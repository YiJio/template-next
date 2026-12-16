// needs /auth routes: use template-node or template-nest, or add your own
// types
import type { User } from '@/types';
import type { AuthService } from '../types';
// client
import { request, RequestError } from './client';

export const authService: AuthService = {
	async signUp(data) {
		return (await request<{ user: User }>('/auth/signup', { method: 'POST', body: data })).user;
	},
	async signIn(data) {
		const result = await request<{ user: User; mfaRequired?: boolean }>('/auth/signin', { method: 'POST', body: data });
		// add a code screen that posts to /auth/totp/verify if you use two-factor
		if (result.mfaRequired) throw new Error('This account needs a two-factor code.');
		return result.user;
	},
	async signOut() {
		await request('/auth/signout', { method: 'POST' });
	},
	async getCurrentUser() {
		try {
			return (await request<{ user: User }>('/auth/me')).user;
		} catch (error) {
			if (error instanceof RequestError && error.status === 401) return null;
			throw error;
		}
	},
};
