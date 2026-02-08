"use client";

import { OmniPayWidget } from "@/components/OmniPayWidget";
import { useState } from "react";

// Simple product data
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
	// In a real app, API Key would come from env or user input
	const [apiKey, setApiKey] = useState(
		"sk_b3a82b8f3ae886e007ff043bc671c1ef7b9c8f227093064a",
	);

	return (
		<div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500 selection:text-white">
			{/* Header */}
			<header className="border-b border-gray-800 p-6 sticky top-0 bg-black/80 backdrop-blur-md z-10">
				<div className="max-w-6xl mx-auto flex justify-between items-center">
					<div className="flex items-center gap-2">
						<div className="h-8 w-8 bg-gradient-to-tr from-pink-500 to-violet-500 rounded-lg animate-pulse" />
						<h1 className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
							CYBER.STORE
						</h1>
					</div>
					<div className="flex items-center gap-4 text-sm text-gray-400">
						<span>Home</span>
						<span>Products</span>
						<span>Support</span>
						<div className="bg-gray-900 px-3 py-1 rounded-full border border-gray-800 text-xs">
							Demo Mode
						</div>
					</div>
				</div>
			</header>

			<main className="max-w-6xl mx-auto p-6 py-12">
				{/* Banner */}
				<section className="mb-16 relative overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50">
					<div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-violet-500/10" />
					<div className="relative p-12 md:p-24 text-center">
						<h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
							Future Fashion <br /> is Here.
						</h2>
						<p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
							Authorized retailer of high-tech streetwear. Secure crypto
							payments powered by OmniPay.
						</p>
						<div className="flex justify-center gap-4">
							<button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
								Shop Collection
							</button>
							<button className="border border-white/20 px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors">
								Learn More
							</button>
						</div>
					</div>
				</section>

				{/* Product Grid */}
				<h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
					<span className="h-1 w-8 bg-pink-500 rounded-full" />
					Featured Drops
				</h3>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{PRODUCTS.map((product) => (
						<div
							key={product.id}
							className="group bg-gray-900/40 border border-gray-800 rounded-2xl overflow-hidden hover:border-pink-500/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(236,72,153,0.3)]">
							<div className="aspect-square relative overflow-hidden">
								<img
									src={product.image}
									alt={product.name}
									className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
									<span className="text-sm font-mono text-pink-400">
										In Stock • 3 Left
									</span>
								</div>
							</div>

							<div className="p-6">
								<div className="flex justify-between items-start mb-4">
									<div>
										<h3 className="text-xl font-bold mb-1">{product.name}</h3>
										<p className="text-gray-400 text-sm">Limited Edition</p>
									</div>
									<div className="text-right">
										<p className="text-xl font-mono font-bold text-white">
											${product.price}
										</p>
										<p className="text-xs text-green-400">USDC Accepted</p>
									</div>
								</div>

								{/* OmniPay SDK Integration */}
								<div className="mt-4 pt-4 border-t border-gray-800">
									<OmniPayWidget
										apiKey={apiKey}
										productId={product.id}
										amount={product.price}
										trigger={
											<button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 group-hover:scale-[1.02] active:scale-95">
												<span>Buy with OmniPay</span>
												<svg
													className="w-4 h-4"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24">
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="2"
														d="M13 10V3L4 14h7v7l9-11h-7z"></path>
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
			<footer className="border-t border-gray-900 mt-24 py-12 text-center text-gray-600 text-sm">
				<p>© 2026 CYBER.STORE Demo Vendor. Powered by OmniPay.</p>
			</footer>
		</div>
	);
}
