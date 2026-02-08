import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { invoices, merchants, users, transactions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";

/**
 * GET /api/pay/[invoiceId]
 * Get invoice details for payment page
 */
export async function GET(
	req: NextRequest,
	{ params }: { params: Promise<{ invoiceId: string }> },
) {
	try {
		const { invoiceId } = await params;

		const invoice = await db.query.invoices.findFirst({
			where: eq(invoices.id, invoiceId),
		});

		if (!invoice) {
			return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
		}

		if (invoice.status !== "pending") {
			return NextResponse.json(
				{ error: "Invoice is no longer valid" },
				{ status: 400 },
			);
		}

		// Check expiry
		if (new Date() > invoice.expiresAt) {
			return NextResponse.json(
				{ error: "Invoice has expired" },
				{ status: 400 },
			);
		}

		// Get merchant name
		const merchant = await db.query.merchants.findFirst({
			where: eq(merchants.id, invoice.merchantId),
		});

		return NextResponse.json({
			invoice: {
				id: invoice.id,
				amountUsdc: invoice.amountUsdc,
				status: invoice.status,
				merchantName: merchant?.name || "Unknown Merchant",
				expiresAt: invoice.expiresAt.toISOString(),
			},
		});
	} catch (error) {
		console.error("Get Invoice Error:", error);
		return NextResponse.json(
			{ error: "Failed to get invoice" },
			{ status: 500 },
		);
	}
}

/**
 * POST /api/pay/[invoiceId]
 * Execute payment for an invoice
 */
export async function POST(
	req: NextRequest,
	{ params }: { params: Promise<{ invoiceId: string }> },
) {
	try {
		const { invoiceId } = await params;
		const cookieStore = await cookies();
		const session = cookieStore.get("omnipay_session");

		if (!session?.value) {
			return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
		}

		const userId = session.value.split("_")[0];

		// Get user
		const user = await db.query.users.findFirst({
			where: eq(users.id, userId),
		});

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		// Get invoice
		const invoice = await db.query.invoices.findFirst({
			where: eq(invoices.id, invoiceId),
		});

		if (!invoice) {
			return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
		}

		if (invoice.status !== "pending") {
			return NextResponse.json(
				{ error: "Invoice is no longer valid" },
				{ status: 400 },
			);
		}

		// Check balance
		const userBalance = parseFloat(user.balanceUsdc);
		const paymentAmount = parseFloat(invoice.amountUsdc);

		if (userBalance < paymentAmount) {
			return NextResponse.json(
				{ error: "Insufficient balance" },
				{ status: 400 },
			);
		}

		// Get merchant
		const merchant = await db.query.merchants.findFirst({
			where: eq(merchants.id, invoice.merchantId),
		});

		// Execute payment: Deduct from user, update invoice
		const newBalance = (userBalance - paymentAmount).toFixed(2);

		// Update user balance
		await db
			.update(users)
			.set({
				balanceUsdc: newBalance,
				updatedAt: new Date(),
			})
			.where(eq(users.id, userId));

		// Update invoice status
		await db
			.update(invoices)
			.set({
				status: "paid",
				customerAddress: user.walletAddress || user.email,
				txHash: `omnipay_${Date.now()}`, // Simulated tx hash
			})
			.where(eq(invoices.id, invoiceId));

		// Create transaction record
		await db.insert(transactions).values({
			userId: userId,
			invoiceId: invoiceId,
			type: "payment",
			amount: invoice.amountUsdc,
			status: "completed",
			description: `Payment to ${merchant?.name || "Merchant"}`,
		});

		return NextResponse.json({
			success: true,
			newBalance: newBalance,
		});
	} catch (error) {
		console.error("Payment Error:", error);
		return NextResponse.json(
			{ error: "Failed to process payment" },
			{ status: 500 },
		);
	}
}
