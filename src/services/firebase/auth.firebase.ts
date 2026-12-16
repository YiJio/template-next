// packages
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, type User as FirebaseUser } from 'firebase/auth';
// libraries
import { getFirebaseAuth } from '@/lib/firebase';
// types
import type { AuthService } from '../types';

const toUser = (user: FirebaseUser) => ({ id: user.uid, email: user.email ?? '', username: user.displayName, displayName: user.displayName });

export const authService: AuthService = {
	async signUp({ email, password, username }) {
		const { user } = await createUserWithEmailAndPassword(getFirebaseAuth(), email, password);
		await updateProfile(user, { displayName: username });
		return toUser(user);
	},
	async signIn({ email, password }) {
		return toUser((await signInWithEmailAndPassword(getFirebaseAuth(), email, password)).user);
	},
	async signOut() {
		await signOut(getFirebaseAuth());
	},
	async getCurrentUser() {
		const auth = getFirebaseAuth();
		await auth.authStateReady();
		return auth.currentUser ? toUser(auth.currentUser) : null;
	},
};
