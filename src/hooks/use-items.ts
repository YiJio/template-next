'use client';

// packages
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
// services
import { itemsService } from '@/services';
// types
import type { Item, ItemInput } from '@/types';

export function useItems() {
	const [items, setItems] = useState<Item[]>([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		itemsService.list()
			.then(setItems)
			.catch((error: Error) => toast.error(error.message))
			.finally(() => setIsLoading(false));
	}, []);

	// show the error instead of throwing into an event handler
	const run = async (action: () => Promise<void>) => {
		try {
			await action();
		} catch (error) {
			toast.error((error as Error).message);
		}
	};

	const createItem = (data: ItemInput) => run(async () => {
		const item = await itemsService.create(data);
		setItems((list) => [...list, item]);
	});

	const removeItem = (id: string) => run(async () => {
		await itemsService.remove(id);
		setItems((list) => list.filter((item) => item.id !== id));
	});

	return { items, isLoading, createItem, removeItem };
}
