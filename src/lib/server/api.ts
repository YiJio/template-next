// shared helpers for route handlers
// packages
import 'server-only';
import { NextResponse } from 'next/server';
import { z } from 'zod';
// libraries
import { getUserId } from './auth';

export class ApiError extends Error {
	constructor(public status: number, message: string) {
		super(message);
	}
}

export async function readBody<T>(request: Request, schema: z.ZodType<T>): Promise<T> {
	const result = schema.safeParse(await request.json().catch(() => null));
	if (!result.success) throw new ApiError(400, z.prettifyError(result.error));
	return result.data;
}

type Context<P> = { params: Promise<P> };

// wraps a handler with auth and error responses: { error: string }
export function withUser<P = Record<string, never>>(handler: (request: Request, userId: string, params: P) => Promise<unknown>, status = 200) {
	return async (request: Request, context: Context<P>) => {
		try {
			const userId = await getUserId(request);
			if (!userId) throw new ApiError(401, 'Unauthorized.');
			return NextResponse.json(await handler(request, userId, await context.params), { status });
		} catch (error) {
			if (error instanceof ApiError) return NextResponse.json({ error: error.message }, { status: error.status });
			console.error(error);
			return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
		}
	};
}
