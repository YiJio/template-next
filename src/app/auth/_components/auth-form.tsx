'use client';

// packages
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
// types
import type { Credentials } from '@/types';

interface AuthFormProps {
	title: string;
	withUsername?: boolean;
	onSubmit: (data: Credentials) => Promise<void>;
}

export const AuthForm = ({ title, withUsername = false, onSubmit }: AuthFormProps) => {
	const router = useRouter();

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const data = Object.fromEntries(new FormData(event.currentTarget)) as unknown as Credentials;
		try {
			await onSubmit(data);
			router.push('/items');
		} catch (error) {
			toast.error((error as Error).message);
		}
	};

	return (
		<form onSubmit={handleSubmit}>
			<h1>{title}</h1>
			{withUsername && <label>Username <input name='username' required minLength={3} /></label>}
			<label>Email <input name='email' type='email' required /></label>
			<label>Password <input name='password' type='password' required minLength={withUsername ? 12 : 1} /></label>
			<button type='submit'>{title}</button>
		</form>
	);
}
