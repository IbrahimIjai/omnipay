import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	build: {
		lib: {
			entry: resolve(__dirname, "src/main.tsx"),
			name: "OmniPay",
			fileName: "omnipay",
		},
		rollupOptions: {
			// make sure to externalize deps that shouldn't be bundled
			// into your library
			external: ["react", "react-dom"],
			output: {
				globals: {
					react: "React",
					"react-dom": "ReactDOM",
				},
			},
		},
		// Important: Extract CSS to a single file
		cssCodeSplit: false,
		emptyOutDir: false,
	},
	define: {
		"process.env": {}, // simple polyfill
	},
});
