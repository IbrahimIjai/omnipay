"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Invoice {
	id: string;
	amountUsdc: string;
	status: string;
	merchantName: string;
	expiresAt: string;
}

interface User {
	id: string;
	walletAddress: string;
	balance: string;
}

export default function PaymentPage({
	params,
}: {
	params: Promise<{ invoiceId: string }>;
}) {
	const { invoiceId } = use(params);
	const router = useRouter();
	const [user, setUser] = useState<User | null>(null);
	const [invoice, setInvoice] = useState<Invoice | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isPaying, setIsPaying] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	useEffect(() => {
		loadData();
	}, [invoiceId]);

	const loadData = async () => {
		try {
			// Check if user is logged in
			const authRes = await fetch("/api/auth/me");
			if (!authRes.ok) {
				router.push(`/user/login?redirect=/pay/${invoiceId}`);
				return;
			}
			const authData = await authRes.json();
			setUser(authData.user);

			// Load invoice
			const invoiceRes = await fetch(`/api/pay/${invoiceId}`);
			if (!invoiceRes.ok) {
				setError("Invoice not found or expired");
				return;
			}
			const invoiceData = await invoiceRes.json();
			setInvoice(invoiceData.invoice);
		} catch (err) {
			setError("Failed to load payment details");
		} finally {
			setIsLoading(false);
		}
	};

	const handlePay = async () => {
		if (!user || !invoice) return;

		const userBalance = parseFloat(user.balance);
		const paymentAmount = parseFloat(invoice.amountUsdc);

		if (userBalance < paymentAmount) {
			setError("Insufficient balance. Please deposit more USDC.");
			return;
		}

		setIsPaying(true);
		setError(null);

		try {
			const res = await fetch(`/api/pay/${invoiceId}`, {
				method: "POST",
			});

			if (res.ok) {
				setSuccess(true);
				const data = await res.json();
				setUser((prev) =>
					prev ? { ...prev, balance: data.newBalance } : null,
				);
			} else {
				const data = await res.json();
				setError(data.error || "Payment failed");
			}
		} catch (err) {
			setError("Failed to process payment");
		} finally {
			setIsPaying(false);
		}
	};

	if (isLoading) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center">
				<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
			</div>
		);
	}

	if (success) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center p-6">
				<div className="w-full max-w-md bg-zinc-800/50 rounded-2xl p-8 border border-zinc-700 text-center">
					<div className="h-20 w-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
						<span className="text-5xl">✓</span>
					</div>
					<h1 className="text-2xl font-bold text-white mb-2">
						Payment Successful!
					</h1>
					<p className="text-zinc-400 mb-6">
						You paid ${invoice?.amountUsdc} USDC to {invoice?.merchantName}
					</p>
					<div className="space-y-3">
						<Link
							href="/user/dashboard"
							className="block w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:opacity-90 transition-opacity">
							Go to Dashboard
						</Link>
						<button
							onClick={() => window.close()}
							className="block w-full py-3 bg-zinc-700 text-white rounded-xl hover:bg-zinc-600 transition-colors">
							Close Window
						</button>
					</div>
				</div>
			</div>
		);
	}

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

				{/* Payment Card */}
				<div className="bg-zinc-800/50 rounded-2xl p-8 border border-zinc-700">
					<h1 className="text-xl font-bold text-white text-center mb-6">
						Confirm Payment
					</h1>

					{error && !invoice ? (
						<div className="text-center py-8">
							<p className="text-red-400 mb-4">{error}</p>
							<Link
								href="/user/dashboard"
								className="text-yellow-400 hover:underline">
								Go to Dashboard
							</Link>
						</div>
					) : invoice ? (
						<>
							{/* Amount */}
							<div className="bg-zinc-900 rounded-xl p-6 mb-6 text-center">
								<p className="text-zinc-400 text-sm mb-1">Amount to Pay</p>
								<p className="text-4xl font-bold font-mono text-white">
									${invoice.amountUsdc}
									<span className="text-lg text-zinc-400 ml-2">USDC</span>
								</p>
							</div>

							{/* Merchant */}
							<div className="flex items-center justify-between py-3 border-b border-zinc-700 mb-4">
								<span className="text-zinc-400">Merchant</span>
								<span className="font-medium text-white">
									{invoice.merchantName}
								</span>
							</div>

							{/* Your Balance */}
							<div className="flex items-center justify-between py-3 border-b border-zinc-700 mb-6">
								<span className="text-zinc-400">Your Balance</span>
								<span
									className={`font-mono font-bold ${
										parseFloat(user?.balance || "0") >=
										parseFloat(invoice.amountUsdc)
											? "text-green-400"
											: "text-red-400"
									}`}>
									${user?.balance || "0.00"} USDC
								</span>
							</div>

							{error && (
								<div className="bg-red-500/20 border border-red-500/50 rounded-xl px-4 py-3 text-red-400 text-sm mb-4">
									{error}
								</div>
							)}

							{/* Instant Payment Badge */}
							<div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3 mb-6 flex items-center gap-3">
								<span className="text-xl">⚡</span>
								<div>
									<p className="text-sm font-medium text-yellow-400">
										Instant Payment
									</p>
									<p className="text-xs text-zinc-400">
										Via Yellow Network State Channel
									</p>
								</div>
							</div>

							{/* Pay Button */}
							<button
								onClick={handlePay}
								disabled={
									isPaying ||
									parseFloat(user?.balance || "0") <
										parseFloat(invoice.amountUsdc)
								}
								className="w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity text-lg">
								{isPaying ? "Processing..." : `Pay $${invoice.amountUsdc} USDC`}
							</button>

							{parseFloat(user?.balance || "0") <
								parseFloat(invoice.amountUsdc) && (
								<Link
									href="/user/dashboard"
									className="block text-center text-yellow-400 text-sm mt-4 hover:underline">
									Deposit more USDC →
								</Link>
							)}
						</>
					) : null}
				</div>

				<p className="text-center text-zinc-500 text-xs mt-4 font-mono">
					Signed in as {user?.walletAddress?.slice(0, 6)}...
					{user?.walletAddress?.slice(-4)}
				</p>
			</div>
		</div>
	);
}
