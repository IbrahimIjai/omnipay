import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { invoices } from "@/db/schema";
import { eq } from "drizzle-orm";

/**
 * GET /api/invoice/[invoiceId]/status
 * Get invoice payment status (for polling)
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

		return NextResponse.json({
			invoiceId: invoice.id,
			status: invoice.status,
			amount: invoice.amountUsdc,
		});
	} catch (error) {
		console.error("Invoice Status Error:", error);
		return NextResponse.json(
			{ error: "Failed to get invoice status" },
			{ status: 500 },
		);
	}
}
