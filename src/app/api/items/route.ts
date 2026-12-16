// libraries
import { readBody, withUser } from '@/lib/server/api';
import { itemsRepository } from '@/lib/server/items.repository';
// schemas
import { itemSchema } from '@/schemas/item.schema';

export const GET = withUser(async (request, userId) => ({
	items: await itemsRepository.list(userId),
}));

export const POST = withUser(async (request, userId) => ({
	item: await itemsRepository.create(userId, await readBody(request, itemSchema)),
}), 201);
