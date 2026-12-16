'use client';

// packages
import Link from 'next/link';
// contexts
import { useUser } from '@/contexts/user.context';
// components
import { AuthForm } from '../../_components';

export default function SignInPage() {
	const { signIn } = useUser();

	return (
		<>
			<AuthForm title='Sign in' onSubmit={signIn} />
			<Link href='/auth/signup'>Create an account</Link>
		</>
	);
}
