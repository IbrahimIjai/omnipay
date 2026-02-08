import { db } from "@/db/drizzle";
import { merchants, invoices, products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const { apiKey, productId, amount: clientAmount } = body;

		// 1. Validate API Key
		const merchant = await db.query.merchants.findFirst({
			where: eq(merchants.apiKey, apiKey),
		});

		if (!merchant) {
			return NextResponse.json({ error: "Invalid API Key" }, { status: 401 });
		}

		// 2. For hackathon: Use client-provided amount or default to 10.00
		// In production, you'd validate this against actual product prices
		const amount = clientAmount || "10.00";

		// 3. Create Invoice (skip product lookup for hackathon simplicity)
		const [invoice] = await db
			.insert(invoices)
			.values({
				merchantId: merchant.id,
				amountUsdc: amount,
				status: "pending",
				paymentAddress: merchant.walletAddress,
				expiresAt: new Date(Date.now() + 15 * 60 * 1000),
			})
			.returning();
		// Get the base URL from headers or use default
		const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
		const paymentUrl = `${baseUrl}/pay/${invoice.id}`;

		return NextResponse.json({
			invoiceId: invoice.id,
			address: merchant.walletAddress,
			amount: amount,
			merchantName: merchant.name,
			paymentUrl: paymentUrl,
			// QR code now links to OmniPay payment page
			qrCodeData: paymentUrl,
		});
	} catch (error) {
		console.error("Invoice Error:", error);
		return NextResponse.json(
			{ error: "Internal Server Error" },
			{ status: 500 },
		);
	}
}
