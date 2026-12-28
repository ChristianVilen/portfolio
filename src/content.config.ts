import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
	loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		order: z.number(),
		platforms: z.array(z.string()),
		status: z.string(),
		links: z
			.object({
				site: z.url().optional(),
				code: z.url().optional(),
			})
			.optional(),
	}),
});

export const collections = { projects };
