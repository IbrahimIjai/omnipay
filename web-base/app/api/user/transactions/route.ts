import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { transactions } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { cookies } from "next/headers";

/**
 * GET /api/user/transactions
 * Get user's transaction history
 */
export async function GET(req: NextRequest) {
	try {
		const cookieStore = await cookies();
		const session = cookieStore.get("omnipay_session");

		if (!session?.value) {
			return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
		}

		const userId = session.value.split("_")[0];

		const userTransactions = await db.query.transactions.findMany({
			where: eq(transactions.userId, userId),
			orderBy: [desc(transactions.createdAt)],
			limit: 50,
		});

		return NextResponse.json({
			transactions: userTransactions,
		});
	} catch (error) {
		console.error("Transactions Error:", error);
		return NextResponse.json(
			{ error: "Failed to get transactions" },
			{ status: 500 },
		);
	}
}
