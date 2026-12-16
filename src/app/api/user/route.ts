// packages
import { z } from 'zod';
// libraries
import { readBody, withUser } from '@/lib/server/api';

const userSchema = z.object({ name: z.string().trim().min(1).max(100) });

export const GET = withUser(async (request, userId) => {
	// load the user from your database here
	return { user: { id: userId } };
});

export const PUT = withUser(async (request, userId) => {
	const { name } = await readBody(request, userSchema);
	// save the change here
	return { user: { id: userId, name } };
});
