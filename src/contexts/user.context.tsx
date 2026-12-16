'use client';

// packages
import { createContext, useContext, useEffect, useState } from 'react';
// services
import { authService } from '@/services';
// types
import type { Credentials, User } from '@/types';

interface UserContextType {
	user: User | null;
	isLoading: boolean;
	signIn: (data: Credentials) => Promise<void>;
	signUp: (data: Credentials) => Promise<void>;
	signOut: () => Promise<void>;
}

const UserContext = createContext<UserContextType | null | undefined>(undefined);

export function useUser(): UserContextType {
	const context = useContext(UserContext);
	if (context === undefined || context === null) {
		throw new Error('useUser must be used within a UserProvider');
	}
	return context;
}

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
	// states
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		authService.getCurrentUser()
			.then(setUser)
			.catch(console.error)
			.finally(() => setIsLoading(false));
	}, []);

	const signIn = async (data: Credentials) => setUser(await authService.signIn(data));
	const signUp = async (data: Credentials) => setUser(await authService.signUp(data));
	const signOut = async () => {
		await authService.signOut();
		setUser(null);
	};

	return (
		<UserContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
			{children}
		</UserContext.Provider>
	);
};

export default UserContext;
