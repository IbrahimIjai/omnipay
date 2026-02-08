"use client";

import { wagmiAdapter, projectId } from "@/config/wagmi-conifg";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createAppKit } from "@reown/appkit/react";
import { sepolia } from "@reown/appkit/networks";
import React, { type ReactNode } from "react";
import { cookieToInitialState, WagmiProvider, type Config } from "wagmi";

// Set up queryClient
const queryClient = new QueryClient();

if (!projectId) {
	throw new Error("Project ID is not defined");
}

// Set up metadata
const metadata = {
	name: "OmniPay",
	description: "Instant crypto payments powered by Yellow Network",
	url: "https://omnipay.app",
	icons: ["https://avatars.githubusercontent.com/u/179229932"],
};

// Create the modal - Use Sepolia for Yellow Network sandbox testing
const modal = createAppKit({
	adapters: [wagmiAdapter],
	projectId,
	networks: [sepolia],
	defaultNetwork: sepolia,
	metadata: metadata,
	features: {
		analytics: true,
	},
});

function Web3ContextProvider({
	children,
	cookies,
}: {
	children: ReactNode;
	cookies: string | null;
}) {
	let initialState;
	try {
		initialState = cookieToInitialState(
			wagmiAdapter.wagmiConfig as Config,
			cookies,
		);
	} catch {
		// Cookie parsing failed (URL-encoded or malformed), start fresh
		initialState = undefined;
	}

	return (
		<WagmiProvider
			config={wagmiAdapter.wagmiConfig as Config}
			initialState={initialState}>
			<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
		</WagmiProvider>
	);
}

export default Web3ContextProvider;
