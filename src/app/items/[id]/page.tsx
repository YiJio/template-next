'use client';

// packages
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';
// services
import { itemsService } from '@/services';
// types
import type { Item } from '@/types';

export default function ItemPage() {
	const { id } = useParams<{ id: string }>();
	// states
	const [item, setItem] = useState<Item | null>(null);

	useEffect(() => {
		itemsService.get(id).then(setItem).catch((error: Error) => toast.error(error.message));
	}, [id]);

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const title = String(new FormData(event.currentTarget).get('title'));
		try {
			setItem(await itemsService.update(id, { title }));
			toast.success('Saved.');
		} catch (error) {
			toast.error((error as Error).message);
		}
	};

	return (
		<main>
			<Link href='/items'>Back</Link>
			{item && (
				<form onSubmit={handleSubmit}>
					<input name='title' defaultValue={item.title} required />
					<button type='submit'>Save</button>
				</form>
			)}
		</main>
	);
}
