import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";

/**
 * GET /api/auth/me
 * Get current user info
 */
export async function GET(req: NextRequest) {
	try {
		const cookieStore = await cookies();
		const session = cookieStore.get("omnipay_session");

		if (!session?.value) {
			return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
		}

		// Extract user ID from session token
		const userId = session.value.split("_")[0];

		const user = await db.query.users.findFirst({
			where: eq(users.id, userId),
		});

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		return NextResponse.json({
			user: {
				id: user.id,
				email: user.email,
				balance: user.balanceUsdc,
				channelStatus: user.channelStatus,
				walletAddress: user.walletAddress,
				channelId: user.channelId,
			},
		});
	} catch (error) {
		console.error("Auth Check Error:", error);
		return NextResponse.json(
			{ error: "Failed to check auth" },
			{ status: 500 },
		);
	}
}

/**
 * POST /api/auth/me
 * Logout
 */
export async function POST(req: NextRequest) {
	const cookieStore = await cookies();
	cookieStore.delete("omnipay_session");
	return NextResponse.json({ success: true });
}
