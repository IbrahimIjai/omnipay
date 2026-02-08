"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

interface OmniPayProps {
	apiKey: string;
	productId: string;
	amount?: string;
	trigger?: React.ReactNode;
}

type PaymentStep = "idle" | "loading" | "qr" | "success" | "error";

export function OmniPayWidget({
	apiKey,
	productId,
	amount = "10.00",
	trigger,
}: OmniPayProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [step, setStep] = useState<PaymentStep>("idle");
	const [error, setError] = useState<string | null>(null);
	const [paymentData, setPaymentData] = useState<{
		invoiceId: string;
		paymentUrl: string;
		merchantName: string;
		amount: string;
	} | null>(null);

	const handleOpen = async () => {
		setIsOpen(true);
		setStep("loading");
		setError(null);

		try {
			const res = await fetch("http://localhost:3000/api/invoice", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ apiKey, productId, amount }),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.error || "Failed to create invoice");
			}

			setPaymentData({
				invoiceId: data.invoiceId,
				paymentUrl: data.paymentUrl,
				merchantName: data.merchantName,
				amount: data.amount,
			});
			setStep("qr");

			// Start polling for payment status
			pollPaymentStatus(data.invoiceId);
		} catch (err: any) {
			setError(err.message || "Something went wrong");
			setStep("error");
		}
	};

	const pollPaymentStatus = async (invoiceId: string) => {
		// Poll every 3 seconds
		const interval = setInterval(async () => {
			try {
				const res = await fetch(
					`http://localhost:3000/api/invoice/${invoiceId}/status`,
				);
				if (res.ok) {
					const data = await res.json();
					if (data.status === "paid") {
						clearInterval(interval);
						setStep("success");
					}
				}
			} catch (err) {
				// Ignore polling errors
			}
		}, 3000);

		// Stop polling after 15 minutes
		setTimeout(() => clearInterval(interval), 15 * 60 * 1000);
	};

	const handleClose = () => {
		setIsOpen(false);
		setStep("idle");
		setError(null);
		setPaymentData(null);
	};

	const renderContent = () => {
		switch (step) {
			case "loading":
				return (
					<div className="py-12 flex flex-col items-center justify-center">
						<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mb-4"></div>
						<p className="text-zinc-400">Creating payment...</p>
					</div>
				);

			case "qr":
				return (
					<div className="space-y-6">
						{/* Amount */}
						<div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
							<span className="text-zinc-500 text-sm">Total Amount</span>
							<span className="text-2xl font-bold font-mono text-zinc-900 dark:text-white">
								${paymentData?.amount}{" "}
								<span className="text-base text-zinc-400">USDC</span>
							</span>
						</div>

						{/* QR Code */}
						<div className="bg-white p-6 rounded-xl border border-zinc-200 flex flex-col items-center">
							<QRCodeSVG
								value={paymentData?.paymentUrl || ""}
								size={200}
								level="M"
								includeMargin={true}
							/>
							<p className="text-sm text-zinc-500 mt-4 text-center">
								Scan with your phone camera to pay
							</p>
						</div>

						{/* Instructions */}
						<div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl border border-yellow-200 dark:border-yellow-800">
							<p className="text-sm text-yellow-700 dark:text-yellow-300 flex items-center gap-2">
								<span>📱</span>
								Open <strong>OmniPay</strong> on your phone and scan this QR
								code
							</p>
						</div>

						{/* Or open on desktop */}
						<a
							href={paymentData?.paymentUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="block w-full py-3 text-center bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl font-medium transition-colors text-zinc-700 dark:text-zinc-300">
							Or click here to pay on desktop →
						</a>
					</div>
				);

			case "success":
				return (
					<div className="py-8 flex flex-col items-center justify-center text-center">
						<div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
							<span className="text-5xl">✓</span>
						</div>
						<h4 className="text-xl font-bold mb-2 text-green-600">
							Payment Received!
						</h4>
						<p className="text-zinc-500 text-sm mb-2">
							Thank you for your payment of ${paymentData?.amount} USDC
						</p>
						<p className="text-zinc-400 text-xs mb-6">
							Your order is being processed
						</p>
						<button
							onClick={handleClose}
							className="px-6 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-xl font-medium transition-colors">
							Close
						</button>
					</div>
				);

			case "error":
				return (
					<div className="py-8 flex flex-col items-center justify-center text-center">
						<div className="h-16 w-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
							<span className="text-2xl">✗</span>
						</div>
						<h4 className="text-lg font-bold mb-2 text-red-600">
							Payment Error
						</h4>
						<p className="text-zinc-500 text-sm mb-4">{error}</p>
						<button
							onClick={handleOpen}
							className="px-6 py-3 bg-zinc-100 hover:bg-zinc-200 rounded-xl font-medium transition-colors">
							Try Again
						</button>
					</div>
				);

			default:
				return null;
		}
	};

	return (
		<>
			<div onClick={handleOpen} className="cursor-pointer inline-block">
				{trigger || (
					<button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:opacity-90 text-white font-medium py-2 px-4 rounded-lg transition-opacity flex items-center gap-2">
						<span>⚡</span>
						<span>Pay with OmniPay</span>
					</button>
				)}
			</div>

			{isOpen && (
				<div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
					<div
						className="absolute inset-0 bg-black/50 backdrop-blur-sm"
						onClick={handleClose}
					/>

					<div className="relative bg-white dark:bg-zinc-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
						<div className="p-6">
							<div className="flex justify-between items-center mb-6">
								<h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
									<span className="h-8 w-8 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-white text-sm">
										⚡
									</span>
									OmniPay
								</h3>
								<button
									onClick={handleClose}
									className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
									✕
								</button>
							</div>

							{renderContent()}
						</div>

						<div className="p-4 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 text-center">
							<p className="text-xs text-zinc-400 flex items-center justify-center gap-1">
								Powered by{" "}
								<span className="font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
									Yellow Network
								</span>
							</p>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
