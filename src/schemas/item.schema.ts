// packages
import { z } from 'zod';

export const itemSchema = z.object({
	title: z.string().trim().min(1).max(200),
	description: z.string().max(5000).optional(),
});

export const itemUpdateSchema = itemSchema.partial();
