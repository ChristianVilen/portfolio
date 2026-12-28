import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	site: "https://christian.getmysli.app",
	trailingSlash: "always",
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Familjen Grotesk",
			cssVariable: "--font-familjen",
			weights: ["400 700"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["Helvetica Neue", "Arial", "sans-serif"],
		},
	],
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
