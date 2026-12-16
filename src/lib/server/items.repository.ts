// sample data layer: replace these functions with your database.
// memory only: data resets on restart and is NOT shared between serverless instances
// packages
import 'server-only';
// types
import type { Item, ItemInput } from '@/types';

type Row = Item & { ownerId: string };

// kept on globalThis so hot reload does not wipe it
const store = globalThis as unknown as { items?: Map<string, Row> };
const rows = (store.items ??= new Map<string, Row>());

const toItem = ({ id, title, description }: Row): Item => ({ id, title, description });
const owned = (ownerId: string, id: string) => {
	const row = rows.get(id);
	return row?.ownerId === ownerId ? row : null;
};

export const itemsRepository = {
	async list(ownerId: string) {
		return [...rows.values()].filter((row) => row.ownerId === ownerId).map(toItem);
	},
	async get(ownerId: string, id: string) {
		const row = owned(ownerId, id);
		return row ? toItem(row) : null;
	},
	async create(ownerId: string, data: ItemInput) {
		const row = { description: '', ...data, id: crypto.randomUUID(), ownerId };
		rows.set(row.id, row);
		return toItem(row);
	},
	async update(ownerId: string, id: string, data: Partial<ItemInput>) {
		const row = owned(ownerId, id);
		return row ? toItem(Object.assign(row, data)) : null;
	},
	async remove(ownerId: string, id: string) {
		return Boolean(owned(ownerId, id)) && rows.delete(id);
	},
};
