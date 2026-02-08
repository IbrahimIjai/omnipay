"use client";
import { createMerchant } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import {
	IconBuildingStore,
	IconMail,
	IconWallet,
	IconLoader2,
	IconArrowRight,
} from "@tabler/icons-react";
import { useFormStatus } from "react-dom";

function SubmitButton({
	isConnected,
	address,
}: {
	isConnected: boolean;
	address: string | undefined;
}) {
	const { pending } = useFormStatus();

	return (
		<Button
			type="submit"
			className="w-full"
			disabled={(!isConnected && !address) || pending}>
			{pending ? (
				<>
					<IconLoader2 className="animate-spin mr-2 h-4 w-4" />
					Creating Account...
				</>
			) : (
				<>
					Create Merchant Account
					<IconArrowRight className="ml-2 h-4 w-4" />
				</>
			)}
		</Button>
	);
}

export function RegisterForm() {
	const { address, isConnected } = useAppKitAccount();
	const { open } = useAppKit();

	return (
		<form action={createMerchant} className="space-y-4">
			<div className="space-y-2">
				<label
					htmlFor="name"
					className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
					Store Name
				</label>
				<div className="relative">
					<IconBuildingStore className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
					<Input
						name="name"
						id="name"
						placeholder="My Cool Store"
						className="pl-9"
						required
					/>
				</div>
			</div>

			<div className="space-y-2">
				<label
					htmlFor="email"
					className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
					Email
				</label>
				<div className="relative">
					<IconMail className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
					<Input
						name="email"
						id="email"
						type="email"
						placeholder="merchant@example.com"
						className="pl-9"
						required
					/>
				</div>
			</div>

			<div className="space-y-2">
				<label
					htmlFor="walletAddress"
					className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
					Wallet Address (USDC)
				</label>
				<div className="flex gap-2">
					<div className="relative flex-1">
						<IconWallet className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
						<Input
							key={address || "empty"}
							name="walletAddress"
							id="walletAddress"
							placeholder="0x..."
							defaultValue={address || ""}
							readOnly={!!address}
							required
							className="pl-9"
						/>
					</div>
					{!isConnected && (
						<Button type="button" variant="outline" onClick={() => open()}>
							Connect
						</Button>
					)}
				</div>
				{isConnected && (
					<p className="text-xs text-muted-foreground flex items-center">
						<span className="h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse" />
						Connected:{" "}
						<span className="font-mono ml-1">
							{address?.slice(0, 6)}...{address?.slice(-4)}
						</span>
					</p>
				)}
			</div>

			<SubmitButton isConnected={isConnected} address={address} />
		</form>
	);
}
