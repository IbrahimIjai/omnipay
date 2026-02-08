import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { users, transactions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";

/**
 * POST /api/user/deposit
 * Simulate depositing USDC into user's Yellow channel
 */
export async function POST(req: NextRequest) {
	try {
		const cookieStore = await cookies();
		const session = cookieStore.get("omnipay_session");

		if (!session?.value) {
			return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
		}

		const userId = session.value.split("_")[0];
		const body = await req.json();
		const { amount } = body;

		if (!amount || parseFloat(amount) <= 0) {
			return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
		}

		// Get current user
		const user = await db.query.users.findFirst({
			where: eq(users.id, userId),
		});

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		// Calculate new balance
		const currentBalance = parseFloat(user.balanceUsdc);
		const depositAmount = parseFloat(amount);
		const newBalance = (currentBalance + depositAmount).toFixed(2);

		// Update user balance and channel status
		await db
			.update(users)
			.set({
				balanceUsdc: newBalance,
				channelStatus: "active",
				updatedAt: new Date(),
			})
			.where(eq(users.id, userId));

		// Create transaction record
		await db.insert(transactions).values({
			userId: userId,
			type: "deposit",
			amount: amount,
			status: "completed",
			description: "USDC deposit via Yellow Network",
		});

		return NextResponse.json({
			success: true,
			newBalance: newBalance,
		});
	} catch (error) {
		console.error("Deposit Error:", error);
		return NextResponse.json({ error: "Failed to deposit" }, { status: 500 });
	}
}
