import {
	createAppSessionMessage,
	parseAnyRPCResponse,
	createGetChannelsMessage,
	type MessageSigner,
	RPCProtocolVersion,
	type RPCAppDefinition,
	type RPCAppSessionAllocation,
} from "@erc7824/nitrolite";
import type { Hex, Address } from "viem";

export const CLEARNODE_URLS = {
	sandbox: "wss://clearnet-sandbox.yellow.com/ws",
	production: "wss://clearnet.yellow.com/ws",
} as const;

export const YELLOW_APPS_URL = "https://apps.yellow.com";
export const FAUCET_URL =
	"https://clearnet-sandbox.yellow.com/faucet/requestTokens";

export const USDC_CONTRACTS = {
	sepolia: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238" as Address,
	mainnet: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" as Address,
} as const;

export const USDC_DECIMALS = 6;

export function formatUSDC(amount: string): string {
	const parsed = parseFloat(amount);
	return Math.floor(parsed * 10 ** USDC_DECIMALS).toString();
}

export function parseUSDC(amount: string): string {
	const parsed = parseInt(amount, 10);
	return (parsed / 10 ** USDC_DECIMALS).toFixed(2);
}

export async function requestTestTokens(
	userAddress: string,
): Promise<{ success: boolean; message: string }> {
	try {
		const response = await fetch(FAUCET_URL, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ userAddress }),
		});

		if (!response.ok) {
			const error = await response.text();
			return { success: false, message: error || "Failed to request tokens" };
		}

		const data = await response.json();
		return {
			success: true,
			message: data.message || "Tokens requested successfully",
		};
	} catch (error) {
		return {
			success: false,
			message: error instanceof Error ? error.message : "Unknown error",
		};
	}
}

export class ClearNodeConnection {
	private ws: WebSocket | null = null;
	private url: string;
	private isConnected = false;
	private messageHandlers: Map<string, (data: any) => void> = new Map();
	private eventHandlers: Map<string, Array<(...args: any[]) => void>> =
		new Map();

	constructor(url: string = CLEARNODE_URLS.sandbox) {
		this.url = url;
	}

	connect(): Promise<void> {
		return new Promise((resolve, reject) => {
			this.ws = new WebSocket(this.url);

			this.ws.onopen = () => {
				console.log(`Connected to ClearNode at ${this.url}`);
				this.isConnected = true;
				this.emit("connected");
				resolve();
			};

			this.ws.onmessage = (event) => {
				try {
					const message = parseAnyRPCResponse(event.data);
					this.emit("message", message);

					if (message.method && this.messageHandlers.has(message.method)) {
						this.messageHandlers.get(message.method)!(message);
					}
				} catch (error) {
					console.error("Error parsing message:", error);
				}
			};

			this.ws.onerror = (error) => {
				console.error("WebSocket error:", error);
				this.emit("error", error);
				reject(error);
			};

			this.ws.onclose = (event) => {
				this.isConnected = false;
				console.log(`WebSocket closed: ${event.code}`);
				this.emit("disconnected", event);
			};

			setTimeout(() => {
				if (!this.isConnected) {
					reject(new Error("Connection timeout"));
				}
			}, 10000);
		});
	}

	send(message: string | object): boolean {
		if (!this.isConnected || !this.ws) {
			console.error("Cannot send message: not connected");
			return false;
		}
		try {
			this.ws.send(
				typeof message === "string" ? message : JSON.stringify(message),
			);
			return true;
		} catch (error) {
			console.error("Error sending message:", error);
			return false;
		}
	}

	onMethod(method: string, handler: (data: any) => void): void {
		this.messageHandlers.set(method, handler);
	}

	on(event: string, callback: (...args: any[]) => void): void {
		if (!this.eventHandlers.has(event)) {
			this.eventHandlers.set(event, []);
		}
		this.eventHandlers.get(event)!.push(callback);
	}

	private emit(event: string, ...args: any[]): void {
		const handlers = this.eventHandlers.get(event);
		if (handlers) {
			handlers.forEach((callback) => callback(...args));
		}
	}

	disconnect(): void {
		if (this.ws) {
			this.ws.close(1000, "User initiated disconnect");
		}
	}

	get connected(): boolean {
		return this.isConnected;
	}
}

export interface PaymentRequest {
	invoiceId: string;
	merchantAddress: string;
	amount: string;
	currency: string;
}

export interface ChannelBalance {
	available: string;
	pending: string;
	total: string;
}

export async function createPaymentSession(
	connection: ClearNodeConnection,
	signer: MessageSigner,
	customerAddress: Address,
	merchantAddress: Address,
	amount: string,
	application: string = "omnipay",
): Promise<{ success: boolean; appSessionId?: string; error?: string }> {
	return new Promise(async (resolve) => {
		try {
			const amountFormatted = formatUSDC(amount);

			const appDefinition: RPCAppDefinition = {
				application: application,
				protocol: RPCProtocolVersion.NitroRPC_0_4,
				participants: [customerAddress, merchantAddress] as Hex[],
				weights: [100, 0],
				quorum: 100,
				challenge: 0,
				nonce: Date.now(),
			};

			const allocations: RPCAppSessionAllocation[] = [
				{
					participant: customerAddress,
					asset: "usdc",
					amount: amountFormatted,
				},
				{
					participant: merchantAddress,
					asset: "usdc",
					amount: "0",
				},
			];

			const signedMessage = await createAppSessionMessage(signer, {
				definition: appDefinition,
				allocations: allocations,
			});

			connection.onMethod("create_app_session", (response) => {
				if (response.params?.app_session_id) {
					resolve({
						success: true,
						appSessionId: response.params.app_session_id,
					});
				} else {
					resolve({
						success: false,
						error: "Failed to create app session",
					});
				}
			});

			connection.send(signedMessage);

			setTimeout(() => {
				resolve({ success: false, error: "Session creation timeout" });
			}, 15000);
		} catch (error) {
			resolve({
				success: false,
				error: error instanceof Error ? error.message : "Unknown error",
			});
		}
	});
}

export async function getChannels(
	connection: ClearNodeConnection,
	signer: MessageSigner,
	userAddress: Address,
): Promise<any[]> {
	return new Promise(async (resolve) => {
		try {
			const message = await createGetChannelsMessage(signer, userAddress);

			connection.onMethod("get_channels", (response) => {
				resolve(response.params || []);
			});

			connection.send(message);

			setTimeout(() => resolve([]), 10000);
		} catch (error) {
			console.error("Error getting channels:", error);
			resolve([]);
		}
	});
}

export class OmniPayService {
	private connection: ClearNodeConnection;
	private signer: MessageSigner | null = null;
	private userAddress: Address | null = null;

	constructor(sandbox: boolean = true) {
		this.connection = new ClearNodeConnection(
			sandbox ? CLEARNODE_URLS.sandbox : CLEARNODE_URLS.production,
		);
	}

	async connect(): Promise<void> {
		await this.connection.connect();
	}

	setSigner(signer: MessageSigner, address: Address): void {
		this.signer = signer;
		this.userAddress = address;
	}

	async payMerchant(
		merchantAddress: Address,
		amount: string,
		invoiceId?: string,
	): Promise<{ success: boolean; sessionId?: string; error?: string }> {
		if (!this.signer || !this.userAddress) {
			return { success: false, error: "Wallet not connected" };
		}

		return createPaymentSession(
			this.connection,
			this.signer,
			this.userAddress,
			merchantAddress,
			amount,
			invoiceId ? `omnipay:${invoiceId}` : "omnipay",
		);
	}

	async getBalance(): Promise<ChannelBalance | null> {
		if (!this.signer || !this.userAddress) {
			return null;
		}

		const channels = await getChannels(
			this.connection,
			this.signer,
			this.userAddress,
		);

		if (channels.length === 0) {
			return { available: "0.00", pending: "0.00", total: "0.00" };
		}

		let total = 0;
		for (const channel of channels) {
			if (channel.balance) {
				total += parseInt(channel.balance, 10);
			}
		}

		return {
			available: parseUSDC(total.toString()),
			pending: "0.00",
			total: parseUSDC(total.toString()),
		};
	}

	getDepositUrl(): string {
		return YELLOW_APPS_URL;
	}

	disconnect(): void {
		this.connection.disconnect();
	}
}
