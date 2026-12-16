// fake auth for building UI. NOT secure: never ship this
// types
import type { User } from '@/types';
import type { AuthService } from '../types';

const KEY = 'mock-user';

const save = (user: User) => { localStorage.setItem(KEY, JSON.stringify(user)); return user; };

export const authService: AuthService = {
	async signUp({ email, username }) {
		return save({ id: crypto.randomUUID(), email, username, displayName: username });
	},
	async signIn({ email }) {
		return save({ id: 'mock', email, username: email.split('@')[0], displayName: email.split('@')[0] });
	},
	async signOut() {
		localStorage.removeItem(KEY);
	},
	async getCurrentUser() {
		return JSON.parse(localStorage.getItem(KEY) || 'null') as User | null;
	},
};
