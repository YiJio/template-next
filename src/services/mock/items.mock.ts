// types
import type { Item } from '@/types';
import type { ItemsService } from '../types';

const KEY = 'mock-items';

const read = (): Item[] => JSON.parse(localStorage.getItem(KEY) || '[]');
const save = (items: Item[]) => localStorage.setItem(KEY, JSON.stringify(items));

export const itemsService: ItemsService = {
	async list() {
		return read();
	},
	async get(id) {
		return read().find((item) => item.id === id) ?? null;
	},
	async create(data) {
		const item = { description: '', ...data, id: crypto.randomUUID() };
		save([...read(), item]);
		return item;
	},
	async update(id, data) {
		save(read().map((item) => (item.id === id ? { ...item, ...data } : item)));
		return (await this.get(id))!;
	},
	async remove(id) {
		save(read().filter((item) => item.id !== id));
	},
};
