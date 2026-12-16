'use client';

// packages
import Link from 'next/link';
// contexts
import { useUser } from '@/contexts/user.context';
// components
import { AuthForm } from '../../_components';

export default function SignUpPage() {
	const { signUp } = useUser();

	return (
		<>
			<AuthForm title='Sign up' withUsername onSubmit={signUp} />
			<Link href='/auth/signin'>I already have an account</Link>
		</>
	);
}
