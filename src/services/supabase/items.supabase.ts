// run items.sql once: its row level security is your access control
// libraries
import { getSupabase } from '@/lib/supabase';
// types
import type { Item } from '@/types';
import type { ItemsService } from '../types';

const table = () => getSupabase().from('items');

const unwrap = <T>({ data, error }: { data: unknown; error: Error | null }) => {
	if (error) throw error;
	return data as T;
};

export const itemsService: ItemsService = {
	async list() {
		return unwrap<Item[]>(await table().select('*').order('created_at'));
	},
	async get(id) {
		return unwrap<Item | null>(await table().select('*').eq('id', id).maybeSingle());
	},
	async create(data) {
		return unwrap<Item>(await table().insert(data).select().single());
	},
	async update(id, data) {
		return unwrap<Item>(await table().update(data).eq('id', id).select().single());
	},
	async remove(id) {
		unwrap(await table().delete().eq('id', id));
	},
};
