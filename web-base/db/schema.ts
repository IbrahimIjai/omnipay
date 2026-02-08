import {
	pgTable,
	text,
	timestamp,
	uuid,
	boolean,
	decimal,
} from "drizzle-orm/pg-core";

export const merchants = pgTable("merchants", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	walletAddress: text("wallet_address").notNull(),
	apiKey: text("api_key").notNull().unique(),
	logoUrl: text("logo_url"),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
	id: uuid("id").primaryKey().defaultRandom(),
	merchantId: uuid("merchant_id")
		.references(() => merchants.id)
		.notNull(),
	name: text("name").notNull(),
	description: text("description"),
	priceUsdc: decimal("price_usdc", { precision: 10, scale: 2 }).notNull(),
	imageUrl: text("image_url"),
	active: boolean("active").default(true).notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const invoices = pgTable("invoices", {
	id: uuid("id").primaryKey().defaultRandom(),
	merchantId: uuid("merchant_id")
		.references(() => merchants.id)
		.notNull(),
	productId: uuid("product_id").references(() => products.id),
	amountUsdc: decimal("amount_usdc", { precision: 10, scale: 2 }).notNull(),
	status: text("status", { enum: ["pending", "paid", "failed", "expired"] })
		.default("pending")
		.notNull(),
	paymentAddress: text("payment_address").notNull(),
	customerAddress: text("customer_address"),
	txHash: text("tx_hash"),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	expiresAt: timestamp("expires_at").notNull(),
});
