import { http, createConfig } from "wagmi";
import { sepolia, baseSepolia } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

// Get WalletConnect Project ID from env or use a placeholder
const projectId =
	process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "your-project-id";

export const config = createConfig({
	chains: [sepolia, baseSepolia],
	connectors: [injected(), walletConnect({ projectId })],
	transports: {
		[sepolia.id]: http(),
		[baseSepolia.id]: http(),
	},
});
