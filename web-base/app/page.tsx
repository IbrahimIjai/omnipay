import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
	return (
		<div className="flex h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white p-4">
			{/* Logo */}
			<div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-3xl mb-6">
				⚡
			</div>
			<h1 className="text-4xl font-bold mb-2 tracking-tighter">OmniPay</h1>
			<p className="text-xl text-zinc-400 mb-8 text-center max-w-md">
				Instant crypto payments powered by Yellow Network
			</p>

			{/* User Section */}
			<div className="mb-8 w-full max-w-sm">
				<p className="text-xs text-zinc-500 text-center mb-3 uppercase tracking-wider">
					For Customers
				</p>
				<Link href="/user/login" className="block">
					<Button
						size="lg"
						className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold hover:opacity-90">
						Sign In / Sign Up
					</Button>
				</Link>
			</div>

			{/* Divider */}
			<div className="w-full max-w-sm flex items-center gap-4 mb-8">
				<div className="flex-1 h-px bg-zinc-700"></div>
				<span className="text-xs text-zinc-500">OR</span>
				<div className="flex-1 h-px bg-zinc-700"></div>
			</div>

			{/* Merchant Section */}
			<div className="w-full max-w-sm">
				<p className="text-xs text-zinc-500 text-center mb-3 uppercase tracking-wider">
					For Merchants
				</p>
				<div className="flex gap-4">
					<Link href="/register" className="flex-1">
						<Button size="lg" variant="outline" className="w-full">
							Register
						</Button>
					</Link>
					<Link href="/dashboard" className="flex-1">
						<Button size="lg" variant="outline" className="w-full">
							Dashboard
						</Button>
					</Link>
				</div>
			</div>

			{/* Features */}
			<div className="mt-12 flex gap-8 text-center">
				<div>
					<div className="text-2xl mb-2">⚡</div>
					<p className="text-xs text-zinc-500">Instant</p>
				</div>
				<div>
					<div className="text-2xl mb-2">💸</div>
					<p className="text-xs text-zinc-500">Zero Gas</p>
				</div>
				<div>
					<div className="text-2xl mb-2">🔐</div>
					<p className="text-xs text-zinc-500">Secure</p>
				</div>
			</div>
		</div>
	);
}
