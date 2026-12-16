// packages
import type { User as SupabaseUser } from '@supabase/supabase-js';
// libraries
import { getSupabase } from '@/lib/supabase';
// types
import type { AuthService } from '../types';

const toUser = (user: SupabaseUser) => ({ id: user.id, email: user.email ?? '', username: user.user_metadata?.username, displayName: user.user_metadata?.username });

export const authService: AuthService = {
	async signUp({ email, password, username }) {
		const { data, error } = await getSupabase().auth.signUp({ email, password, options: { data: { username } } });
		if (error) throw error;
		// with email confirmation on, there is no session until the link is clicked
		return data.session && data.user ? toUser(data.user) : null;
	},
	async signIn({ email, password }) {
		const { data, error } = await getSupabase().auth.signInWithPassword({ email, password });
		if (error) throw error;
		return toUser(data.user);
	},
	async signOut() {
		const { error } = await getSupabase().auth.signOut();
		if (error) throw error;
	},
	async getCurrentUser() {
		const { data } = await getSupabase().auth.getSession();
		return data.session ? toUser(data.session.user) : null;
	},
};
