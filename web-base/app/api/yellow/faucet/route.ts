import { NextRequest, NextResponse } from "next/server";
import { requestTestTokens } from "@/lib/yellow";

/**
 * Request test USDC tokens from Yellow Network faucet
 * POST /api/yellow/faucet
 * Body: { userAddress: "0x..." }
 */
export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const { userAddress } = body;

		if (!userAddress) {
			return NextResponse.json(
				{ error: "User address is required" },
				{ status: 400 },
			);
		}

		const result = await requestTestTokens(userAddress);

		if (result.success) {
			return NextResponse.json({
				success: true,
				message: result.message,
			});
		} else {
			return NextResponse.json({ error: result.message }, { status: 500 });
		}
	} catch (error) {
		console.error("Faucet Error:", error);
		return NextResponse.json(
			{ error: "Failed to request tokens" },
			{ status: 500 },
		);
	}
}
