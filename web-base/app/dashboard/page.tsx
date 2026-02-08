import { db } from "@/db/drizzle";
import { merchants } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export default async function DashboardPage() {
	const cookieStore = await cookies();
	const merchantId = cookieStore.get("omnipay_merchant_id")?.value;

	if (!merchantId) {
		redirect("/register");
	}

	const [merchant] = await db
		.select()
		.from(merchants)
		.where(eq(merchants.id, merchantId));

	if (!merchant) {
		redirect("/register");
	}

	return (
		<div className="flex bg-gray-50/50 min-h-screen w-full flex-col">
			<main className="flex-1 p-4 sm:p-6 md:p-10">
				<div className="max-w-5xl mx-auto space-y-6">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
							<p className="text-muted-foreground">
								Manage your integration and view your store details.
							</p>
						</div>
						<div className="h-10 w-10 rounded-full bg-linear-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
							{merchant.name.charAt(0).toUpperCase()}
						</div>
					</div>

					<div className="grid gap-6 md:grid-cols-2">
						<Card className="border-none shadow-sm ring-1 ring-gray-200">
							<CardHeader>
								<CardTitle className="text-base font-medium">
									API Configuration
								</CardTitle>
								<CardDescription>
									Use these keys to authenticate your SDK requests.
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="space-y-2">
									<label className="text-sm font-medium text-muted-foreground">
										Secret Key
									</label>
									<div className="flex items-center gap-2 bg-gray-100/50 p-2 rounded-md border border-gray-200">
										<code className="flex-1 font-mono text-xs text-gray-800 truncate">
											{merchant.apiKey}
										</code>
										{/* In a real app, this copy button would be interactive */}
										<button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">
											Copy
										</button>
									</div>
									<p className="text-[10px] text-muted-foreground">
										Do not share your secret key with anyone.
									</p>
								</div>
							</CardContent>
						</Card>

						<Card className="border-none shadow-sm ring-1 ring-gray-200">
							<CardHeader>
								<CardTitle className="text-base font-medium">
									Settlement Settings
								</CardTitle>
								<CardDescription>
									Funds will be settled to this address on Base.
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="space-y-2">
									<label className="text-sm font-medium text-muted-foreground">
										Wallet Address
									</label>
									<div className="flex items-center gap-2">
										<div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
										<code className="font-mono text-sm text-gray-800">
											{merchant.walletAddress}
										</code>
									</div>
								</div>
								<div className="pt-4 mt-4 border-t border-gray-100">
									<div className="flex justify-between items-center text-sm">
										<span className="text-muted-foreground">Status</span>
										<span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
											Active
										</span>
									</div>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</main>
		</div>
	);
}
