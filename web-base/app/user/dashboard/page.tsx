"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface User {
	id: string;
	email: string;
	balance: string;
	channelStatus: string;
	walletAddress: string | null;
}

interface Transaction {
	id: string;
	type: "deposit" | "payment" | "withdrawal";
	amount: string;
	status: string;
	description: string;
	createdAt: string;
}

export default function UserDashboardPage() {
	const router = useRouter();
	const [user, setUser] = useState<User | null>(null);
	const [transactions, setTransactions] = useState<Transaction[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [depositAmount, setDepositAmount] = useState("");
	const [isDepositing, setIsDepositing] = useState(false);

	useEffect(() => {
		checkAuth();
	}, []);

	const checkAuth = async () => {
		try {
			const res = await fetch("/api/auth/me");
			if (res.ok) {
				const data = await res.json();
				setUser(data.user);
				// Load transactions
				loadTransactions();
			} else {
				router.push("/user/login");
			}
		} catch (error) {
			router.push("/user/login");
		} finally {
			setIsLoading(false);
		}
	};

	const loadTransactions = async () => {
		try {
			const res = await fetch("/api/user/transactions");
			if (res.ok) {
				const data = await res.json();
				setTransactions(data.transactions || []);
			}
		} catch (error) {
			console.error("Failed to load transactions");
		}
	};

	const handleDeposit = async () => {
		if (!depositAmount || parseFloat(depositAmount) <= 0) return;

		setIsDepositing(true);
		try {
			const res = await fetch("/api/user/deposit", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ amount: depositAmount }),
			});

			if (res.ok) {
				const data = await res.json();
				setUser((prev) =>
					prev
						? { ...prev, balance: data.newBalance, channelStatus: "active" }
						: null,
				);
				setDepositAmount("");
				loadTransactions();
			}
		} catch (error) {
			console.error("Deposit failed");
		} finally {
			setIsDepositing(false);
		}
	};

	const handleLogout = async () => {
		await fetch("/api/auth/me", { method: "POST" });
		router.push("/user/login");
	};

	if (isLoading) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center">
				<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white">
			{/* Header */}
			<header className="border-b border-zinc-700 p-6">
				<div className="max-w-4xl mx-auto flex items-center justify-between">
					<Link href="/" className="flex items-center gap-3">
						<div className="h-10 w-10 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-xl">
							⚡
						</div>
						<span className="text-xl font-bold">OmniPay</span>
					</Link>
					<div className="flex items-center gap-4">
						<div className="flex items-center gap-2">
							<div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs">
								{user?.walletAddress?.slice(2, 4).toUpperCase()}
							</div>
							<span className="text-zinc-400 text-sm font-mono">
								{user?.walletAddress?.slice(0, 6)}...
								{user?.walletAddress?.slice(-4)}
							</span>
						</div>
						<button
							onClick={handleLogout}
							className="text-sm text-zinc-400 hover:text-white transition-colors">
							Logout
						</button>
					</div>
				</div>
			</header>

			<main className="max-w-4xl mx-auto p-6 space-y-8">
				{/* Balance Card */}
				<div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-8 border border-yellow-500/30">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-zinc-400 text-sm mb-1">Your Balance</p>
							<p className="text-5xl font-bold font-mono">
								${user?.balance || "0.00"}
								<span className="text-xl text-zinc-400 ml-2">USDC</span>
							</p>
						</div>
						<div className="text-right">
							<div className="flex items-center gap-2 mb-2">
								<span
									className={`h-3 w-3 rounded-full ${
										user?.channelStatus === "active"
											? "bg-green-500 animate-pulse"
											: "bg-zinc-500"
									}`}></span>
								<span className="text-sm text-zinc-400">
									Channel: {user?.channelStatus || "none"}
								</span>
							</div>
							<p className="text-xs text-zinc-500">Powered by Yellow Network</p>
						</div>
					</div>
				</div>

				{/* Actions Grid */}
				<div className="grid md:grid-cols-2 gap-6">
					{/* Deposit Card */}
					<div className="bg-zinc-800/50 rounded-2xl p-6 border border-zinc-700">
						<h3 className="text-lg font-bold mb-4 flex items-center gap-2">
							<span>💰</span> Deposit USDC
						</h3>
						<p className="text-zinc-400 text-sm mb-4">
							Add funds to your OmniPay account for instant payments.
						</p>
						<div className="flex gap-3">
							<input
								type="number"
								value={depositAmount}
								onChange={(e) => setDepositAmount(e.target.value)}
								placeholder="Amount"
								className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-500"
							/>
							<button
								onClick={handleDeposit}
								disabled={isDepositing || !depositAmount}
								className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity">
								{isDepositing ? "..." : "Deposit"}
							</button>
						</div>
						<p className="text-xs text-zinc-500 mt-3">
							For testing, use the faucet to get test USDC on Sepolia
						</p>
					</div>

					{/* Scan to Pay Card */}
					<div className="bg-zinc-800/50 rounded-2xl p-6 border border-zinc-700">
						<h3 className="text-lg font-bold mb-4 flex items-center gap-2">
							<span>📱</span> Scan to Pay
						</h3>
						<p className="text-zinc-400 text-sm mb-4">
							Scan a QR code from a merchant to make instant payments.
						</p>
						<Link
							href="/user/scan"
							className="block w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-center font-bold rounded-xl hover:opacity-90 transition-opacity">
							Open Scanner
						</Link>
					</div>
				</div>

				{/* Transaction History */}
				<div className="bg-zinc-800/50 rounded-2xl p-6 border border-zinc-700">
					<h3 className="text-lg font-bold mb-4">Transaction History</h3>
					{transactions.length === 0 ? (
						<p className="text-zinc-500 text-center py-8">
							No transactions yet. Deposit some USDC to get started!
						</p>
					) : (
						<div className="space-y-3">
							{transactions.map((tx) => (
								<div
									key={tx.id}
									className="flex items-center justify-between py-3 border-b border-zinc-700 last:border-0">
									<div className="flex items-center gap-3">
										<span
											className={`h-10 w-10 rounded-full flex items-center justify-center ${
												tx.type === "deposit"
													? "bg-green-500/20 text-green-400"
													: tx.type === "payment"
														? "bg-red-500/20 text-red-400"
														: "bg-blue-500/20 text-blue-400"
											}`}>
											{tx.type === "deposit"
												? "↓"
												: tx.type === "payment"
													? "↑"
													: "→"}
										</span>
										<div>
											<p className="font-medium capitalize">{tx.type}</p>
											<p className="text-xs text-zinc-500">{tx.description}</p>
										</div>
									</div>
									<div className="text-right">
										<p
											className={`font-mono font-bold ${
												tx.type === "deposit"
													? "text-green-400"
													: "text-red-400"
											}`}>
											{tx.type === "deposit" ? "+" : "-"}${tx.amount}
										</p>
										<p className="text-xs text-zinc-500">{tx.status}</p>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</main>
		</div>
	);
}
