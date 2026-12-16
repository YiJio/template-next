// libraries
import { ApiError, readBody, withUser } from '@/lib/server/api';
import { itemsRepository } from '@/lib/server/items.repository';
// schemas
import { itemUpdateSchema } from '@/schemas/item.schema';

type Params = { id: string };

const found = <T>(value: T | null): T => {
	if (!value) throw new ApiError(404, 'Item not found.');
	return value;
};

export const GET = withUser<Params>(async (request, userId, { id }) => ({
	item: found(await itemsRepository.get(userId, id)),
}));

export const PATCH = withUser<Params>(async (request, userId, { id }) => ({
	item: found(await itemsRepository.update(userId, id, await readBody(request, itemUpdateSchema))),
}));

export const DELETE = withUser<Params>(async (request, userId, { id }) => {
	found(await itemsRepository.remove(userId, id));
	return { success: true };
});
