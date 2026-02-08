import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
	return (
		<div className="flex h-screen w-full flex-col items-center justify-center bg-gray-950 text-white p-4">
			<h1 className="text-4xl font-bold mb-4 tracking-tighter">OmniPay</h1>
			<p className="text-xl text-gray-400 mb-8 text-center max-w-md">
				Accept payments instantly with our developer-first SDK.
			</p>
			<div className="flex gap-4">
				<Link href="/register">
					<Button size="lg" className="px-8">
						Get Started
					</Button>
				</Link>
				<Link href="/dashboard">
					<Button variant="outline" size="lg" className="px-8">
						Dashboard
					</Button>
				</Link>
			</div>
		</div>
	);
}
