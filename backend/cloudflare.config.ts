import { bindings, defineConfig } from "cf/config";

/**
 * The old Wrangler `previews` block only repeated the same
 * `TUS_API_BASE_URL` value, so Previews inherit the configuration below.
 * Static files in `./static` are published by Vite (`publicDir`).
 */
export default defineConfig({
	worker: {
		name: "tus",
		compatibilityDate: "2026-10-19",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "src/worker.ts",
		observability: {
			enabled: true,
		},
		env: {
			TUS_API_BASE_URL: bindings.text("https://tus.redparsec.com"),
			ASSETS: bindings.assets(),
		},
	},
});
