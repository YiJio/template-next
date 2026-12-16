'use client';

// packages
import { Toaster } from 'react-hot-toast';
// contexts
import { ModalProvider } from '@/contexts/modal.context';
import { UserProvider } from '@/contexts/user.context';

export const Providers = ({ children }: { children: React.ReactNode }) => (
	<UserProvider>
		<ModalProvider>
			{children}
			<Toaster />
		</ModalProvider>
	</UserProvider>
);
