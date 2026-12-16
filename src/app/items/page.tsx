'use client';

// sample CRUD: replace "item" with your resource
// packages
import Link from 'next/link';
// hooks
import { useItems } from '@/hooks/use-items';

export default function ItemsPage() {
	// hooks
	const { items, isLoading, createItem, removeItem } = useItems();

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;
		createItem({ title: String(new FormData(form).get('title')) });
		form.reset();
	};

	if (isLoading) return <>Loading...</>;

	return (
		<main>
			<h1>Items</h1>
			<form onSubmit={handleSubmit}>
				<input name='title' placeholder='Title' required />
				<button type='submit'>Add</button>
			</form>
			<ul>
				{items.map((item) => (
					<li key={item.id}>
						<Link href={`/items/${item.id}`}>{item.title}</Link>
						<button type='button' onClick={() => removeItem(item.id)}>Delete</button>
					</li>
				))}
			</ul>
		</main>
	);
}
