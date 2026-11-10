import { defineCollection } from "astro/content/config";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const termine = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/termine" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        time: z
            .object({
                von: z.string(),
                bis: z.string(),
            })
            .optional(),
        description: z.string().optional(),
        location: z.string().optional(),
        address_for_maps: z.string().optional(),
        tags: z.array(z.string()).optional(),
        docs: z.array(z.string()).optional(),
    }),
});

export const collections = { termine };
