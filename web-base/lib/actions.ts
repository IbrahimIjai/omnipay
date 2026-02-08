"use server";

import { db } from "@/db/drizzle";
import { merchants } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import crypto from "crypto";
import { cookies } from "next/headers";

export async function createMerchant(formData: FormData) {
	const name = formData.get("name") as string;
	const email = formData.get("email") as string;
	const walletAddress = formData.get("walletAddress") as string;

	if (!name || !email || !walletAddress) {
		throw new Error("Missing required fields");
	}

	const apiKey = `sk_${crypto.randomBytes(24).toString("hex")}`;

	const [newMerchant] = await db
		.insert(merchants)
		.values({
			name,
			email,
			walletAddress,
			apiKey,
		})
		.returning();

	(await cookies()).set("omnipay_merchant_id", newMerchant.id);

	revalidatePath("/");
	redirect("/dashboard");
}
