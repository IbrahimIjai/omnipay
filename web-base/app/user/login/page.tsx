"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccount, useSignMessage, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";

export default function UserLoginPage() {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");

	const { address, isConnected } = useAccount();
	const { connect, isPending: isConnecting } = useConnect();
	const { disconnect } = useDisconnect();
	const { signMessageAsync } = useSignMessage();

	// Check if user is already authenticated
	useEffect(() => {
		if (isConnected && address) {
			checkExistingSession();
		}
	}, [isConnected, address]);

	const checkExistingSession = async () => {
		try {
			const res = await fetch("/api/auth/me");
			if (res.ok) {
				const data = await res.json();
				if (
					data.user?.walletAddress?.toLowerCase() === address?.toLowerCase()
				) {
					router.push("/user/dashboard");
				}
			}
		} catch (err) {
			// Not logged in, continue
		}
	};

	const handleConnectWallet = () => {
		connect({ connector: injected() });
	};

	const handleSignIn = async () => {
		if (!address) return;

		setIsLoading(true);
		setError("");

		try {
			// Create a message to sign
			const message = `Sign this message to login to OmniPay.\n\nWallet: ${address}\nTimestamp: ${Date.now()}`;

			// Request signature
			const signature = await signMessageAsync({ message });

			// Send to backend
			const res = await fetch("/api/auth/wallet", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ address, message, signature }),
			});

			const data = await res.json();

			if (res.ok) {
				router.push("/user/dashboard");
			} else {
				setError(data.error || "Failed to sign in");
			}
		} catch (err: any) {
			if (err.message?.includes("User rejected")) {
				setError("You rejected the signature request");
			} else {
				setError("Failed to sign in. Please try again.");
			}
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center p-6">
			<div className="w-full max-w-md">
				{/* Logo */}
				<Link href="/" className="flex items-center justify-center gap-3 mb-8">
					<div className="h-12 w-12 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-2xl">
						⚡
					</div>
					<span className="text-2xl font-bold text-white">OmniPay</span>
				</Link>

				{/* Card */}
				<div className="bg-zinc-800/50 rounded-2xl p-8 border border-zinc-700 backdrop-blur-sm">
					<h1 className="text-2xl font-bold text-white text-center mb-2">
						Welcome to OmniPay
					</h1>
					<p className="text-zinc-400 text-center mb-6">
						Connect your wallet to get started
					</p>

					{!isConnected ? (
						// Connect Wallet Step
						<div className="space-y-4">
							<button
								onClick={handleConnectWallet}
								disabled={isConnecting}
								className="w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-3">
								{isConnecting ? (
									<>
										<div className="animate-spin rounded-full h-5 w-5 border-2 border-black border-t-transparent"></div>
										Connecting...
									</>
								) : (
									<>
										<span className="text-xl">🦊</span>
										Connect Wallet
									</>
								)}
							</button>

							<p className="text-xs text-zinc-500 text-center">
								Supports MetaMask, WalletConnect, and more
							</p>
						</div>
					) : (
						// Sign In Step
						<div className="space-y-4">
							{/* Connected Wallet */}
							<div className="bg-zinc-900 rounded-xl p-4 flex items-center justify-between">
								<div className="flex items-center gap-3">
									<div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm">
										{address?.slice(2, 4).toUpperCase()}
									</div>
									<div>
										<p className="text-white font-medium text-sm">
											{address?.slice(0, 6)}...{address?.slice(-4)}
										</p>
										<p className="text-green-400 text-xs flex items-center gap-1">
											<span className="h-2 w-2 rounded-full bg-green-400"></span>
											Connected
										</p>
									</div>
								</div>
								<button
									onClick={() => disconnect()}
									className="text-zinc-400 hover:text-white text-sm">
									Disconnect
								</button>
							</div>

							{error && (
								<div className="bg-red-500/20 border border-red-500/50 rounded-xl px-4 py-3 text-red-400 text-sm">
									{error}
								</div>
							)}

							<button
								onClick={handleSignIn}
								disabled={isLoading}
								className="w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2">
								{isLoading ? (
									<>
										<div className="animate-spin rounded-full h-5 w-5 border-2 border-black border-t-transparent"></div>
										Signing in...
									</>
								) : (
									<>
										<span>✍️</span>
										Sign Message to Login
									</>
								)}
							</button>

							<p className="text-xs text-zinc-500 text-center">
								You'll be asked to sign a message to verify ownership
							</p>
						</div>
					)}
				</div>

				{/* Features */}
				<div className="mt-8 grid grid-cols-3 gap-4 text-center">
					<div className="p-4">
						<div className="text-2xl mb-2">⚡</div>
						<p className="text-xs text-zinc-400">Instant Payments</p>
					</div>
					<div className="p-4">
						<div className="text-2xl mb-2">🔒</div>
						<p className="text-xs text-zinc-400">Secure Channels</p>
					</div>
					<div className="p-4">
						<div className="text-2xl mb-2">💸</div>
						<p className="text-xs text-zinc-400">Zero Gas Fees</p>
					</div>
				</div>
			</div>
		</div>
	);
}
