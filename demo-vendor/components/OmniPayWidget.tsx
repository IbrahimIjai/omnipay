"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

interface OmniPayProps {
	apiKey: string;
	productId: string;
	amount?: string;
	trigger?: React.ReactNode;
}

export function OmniPayWidget({
	apiKey,
	productId,
	amount,
	trigger,
}: OmniPayProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [paymentData, setPaymentData] = useState<any>(null);
	const [error, setError] = useState<string | null>(null);

	const handlePay = async () => {
		setIsOpen(true);
		setIsLoading(true);
		setError(null);

		try {
			const API_URL = "http://localhost:3000/api/invoice";

			const res = await fetch(API_URL, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ apiKey, productId, amount }),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.error || "Failed to create invoice");
			}

			setPaymentData(data);
		} catch (err: any) {
			console.error("Payment Error", err);
			setError(err.message || "Something went wrong");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<>
			<div onClick={handlePay} className="cursor-pointer inline-block">
				{trigger || (
					<button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2">
						<span>Pay with OmniPay</span>
					</button>
				)}
			</div>

			{isOpen && (
				<div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
					<div
						className="absolute inset-0 bg-black/50 backdrop-blur-sm"
						onClick={() => setIsOpen(false)}
					/>

					<div className="relative bg-white dark:bg-zinc-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
						<div className="p-6">
							<div className="flex justify-between items-center mb-6">
								<h3 className="text-xl font-bold text-zinc-900 dark:text-white">
									Complete Payment
								</h3>
								<button
									onClick={() => setIsOpen(false)}
									className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
									✕
								</button>
							</div>

							{isLoading ? (
								<div className="py-12 flex flex-col items-center justify-center">
									<div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mb-4"></div>
									<p className="text-zinc-500">
										Initializing secure checkout...
									</p>
								</div>
							) : (
								<div className="space-y-6">
									<div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
										<span className="text-zinc-500 text-sm">Total Amount</span>
										<span className="text-2xl font-bold font-mono text-zinc-900 dark:text-white">
											{paymentData?.amount} USDC
										</span>
									</div>

									<div className="flex justify-center py-4 bg-white p-4 rounded-xl border-zinc-200 border">
										{paymentData?.qrCodeData ? (
											<QRCodeSVG
												value={paymentData.qrCodeData}
												size={192}
												level="M"
												includeMargin={true}
											/>
										) : (
											<div className="h-48 w-48 bg-zinc-100 animate-pulse rounded-lg" />
										)}
									</div>

									<div className="text-center">
										<p className="text-sm text-zinc-500 mb-2">
											Send payment to address:
										</p>
										<code className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded text-xs font-mono break-all block w-full text-center">
											{paymentData?.address}
										</code>
									</div>

									<button className="w-full py-3 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors">
										I have sent it
									</button>
								</div>
							)}
						</div>

						<div className="p-4 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 text-center">
							<p className="text-xs text-zinc-400 flex items-center justify-center gap-1">
								Powered by{" "}
								<span className="font-bold text-indigo-600">OmniPay</span>
							</p>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
