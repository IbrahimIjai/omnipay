import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { OmniPayWidget } from "./components/OmniPayWidget";
import "./index.css";

// IMPORTANT: This file is the entry point for Library Mode.
// It exports the React component so it can be used as a library.
export { OmniPayWidget };

// Optional: Auto-mount behavior for non-React sites
// If window.OmniPayConfig exists, we mount automatically.
if (typeof window !== "undefined" && (window as any).OmniPayConfig) {
	const config = (window as any).OmniPayConfig;
	const rootElement =
		document.getElementById("omnipay-root") ||
		document.body.appendChild(document.createElement("div"));
	createRoot(rootElement).render(
		<StrictMode>
			<OmniPayWidget {...config} />
		</StrictMode>,
	);
}
