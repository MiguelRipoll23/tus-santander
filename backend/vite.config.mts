import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
	// The Worker serves these files through its `ASSETS` binding.
	publicDir: "./static",
	plugins: [cloudflare()],
});
