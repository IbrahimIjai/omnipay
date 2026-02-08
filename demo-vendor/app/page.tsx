"use client";

import { OmniPayWidget } from "@/components/OmniPayWidget";
import { useState } from "react";

const PRODUCTS = [
	{
		id: "prod_hoodie",
		name: "Neon Hoodie",
		price: "50.00",
		image:
			"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
	},
	{
		id: "prod_katana",
		name: "Cyber Katana",
		price: "120.00",
		image:
			"https://images.unsplash.com/photo-1593508512255-86ab42a8e620?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
	},
	{
		id: "prod_mask",
		name: "Hacker Mask",
		price: "25.00",
		image:
			"https://images.unsplash.com/photo-1598124146163-36819847286d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
	},
];

export default function StorePage() {
	const [apiKey] = useState(
		"sk_b3a82b8f3ae886e007ff043bc671c1ef7b9c8f227093064a",
	);

	return (
		<div className="min-h-screen bg-black text-white text-sm font-sans selection:bg-pink-500 selection:text-white">
			{/* Header */}
			<header className="border-b border-gray-800 px-4 py-3 sticky top-0 bg-black/90 backdrop-blur-md z-10">
				<div className="max-w-5xl mx-auto flex justify-between items-center">
					<div className="flex items-center gap-1.5">
						<div className="h-6 w-6 bg-gradient-to-tr from-pink-500 to-violet-500 rounded-md" />
						<h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
							CYBER.STORE
						</h1>
					</div>
					<div className="flex items-center gap-3 text-xs text-gray-400">
						<span className="hover:text-white cursor-pointer">Home</span>
						<span className="hover:text-white cursor-pointer">Products</span>
						<span className="hover:text-white cursor-pointer">Support</span>
						<div className="bg-gray-900 px-2 py-0.5 rounded-full border border-gray-800 text-[10px]">
							Demo
						</div>
					</div>
				</div>
			</header>

			<main className="max-w-5xl mx-auto px-4 py-6">
				{/* Banner */}
				<section className="mb-8 relative overflow-hidden rounded-xl border border-gray-800 bg-gray-900/50">
					<div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-violet-500/10" />
					<div className="relative px-6 py-10 md:py-14 text-center">
						<h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">
							Future Fashion is Here.
						</h2>
						<p className="text-gray-400 max-w-md mx-auto mb-5 text-xs">
							High-tech streetwear. Secure crypto payments powered by OmniPay.
						</p>
						<div className="flex justify-center gap-2">
							<button className="bg-white text-black px-5 py-2 rounded-full text-xs font-semibold hover:bg-gray-200 transition-colors">
								Shop Collection
							</button>
							<button className="border border-white/20 px-5 py-2 rounded-full text-xs font-semibold hover:bg-white/10 transition-colors">
								Learn More
							</button>
						</div>
					</div>
				</section>

				{/* Product Grid */}
				<h3 className="text-base font-bold mb-4 flex items-center gap-2">
					<span className="h-0.5 w-6 bg-pink-500 rounded-full" />
					Featured Drops
				</h3>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{PRODUCTS.map((product) => (
						<div
							key={product.id}
							className="group bg-gray-900/40 border border-gray-800 rounded-xl overflow-hidden hover:border-pink-500/50 transition-all duration-300">
							<div className="aspect-[4/3] relative overflow-hidden">
								<img
									src={product.image}
									alt={product.name}
									className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
									<span className="text-[10px] font-mono text-pink-400">
										In Stock • 3 Left
									</span>
								</div>
							</div>

							<div className="p-3">
								<div className="flex justify-between items-start mb-2">
									<div>
										<h3 className="text-sm font-bold">{product.name}</h3>
										<p className="text-gray-500 text-[10px]">Limited Edition</p>
									</div>
									<div className="text-right">
										<p className="text-sm font-mono font-bold">
											${product.price}
										</p>
										<p className="text-[10px] text-green-400">USDC</p>
									</div>
								</div>

								<div className="pt-2 border-t border-gray-800">
									<OmniPayWidget
										apiKey={apiKey}
										productId={product.id}
										amount={product.price}
										trigger={
											<button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5">
												<span>Buy with OmniPay</span>
												<svg
													className="w-3 h-3"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24">
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="2"
														d="M13 10V3L4 14h7v7l9-11h-7z"
													/>
												</svg>
											</button>
										}
									/>
								</div>
							</div>
						</div>
					))}
				</div>
			</main>

			{/* Footer */}
			<footer className="border-t border-gray-900 mt-12 py-6 text-center text-gray-600 text-[10px]">
				<p>© 2026 CYBER.STORE Demo Vendor. Powered by OmniPay.</p>
			</footer>
		</div>
	);
}
