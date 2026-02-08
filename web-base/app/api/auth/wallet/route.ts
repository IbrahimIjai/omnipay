import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { verifyMessage } from "viem";

/**
 * POST /api/auth/wallet
 * Authenticate user via wallet signature
 */
export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const { address, message, signature } = body;

		if (!address || !message || !signature) {
			return NextResponse.json(
				{ error: "Missing required fields" },
				{ status: 400 },
			);
		}

		// Verify the signature
		const isValid = await verifyMessage({
			address: address as `0x${string}`,
			message,
			signature: signature as `0x${string}`,
		});

		if (!isValid) {
			return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
		}

		// Find or create user
		let user = await db.query.users.findFirst({
			where: eq(users.walletAddress, address.toLowerCase()),
		});

		if (!user) {
			// Create new user
			const [newUser] = await db
				.insert(users)
				.values({
					walletAddress: address.toLowerCase(),
					email: `${address.toLowerCase()}@wallet.omnipay`,
					passwordHash: "wallet_auth", // Not used for wallet auth
				})
				.returning();
			user = newUser;
		}

		// Set session cookie
		const sessionToken = `${user.id}_${Date.now()}`;
		const cookieStore = await cookies();
		cookieStore.set("omnipay_session", sessionToken, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24 * 7, // 7 days
		});

		return NextResponse.json({
			success: true,
			user: {
				id: user.id,
				walletAddress: user.walletAddress,
				balance: user.balanceUsdc,
				channelStatus: user.channelStatus,
			},
		});
	} catch (error) {
		console.error("Wallet Auth Error:", error);
		return NextResponse.json(
			{ error: "Failed to authenticate" },
			{ status: 500 },
		);
	}
}
