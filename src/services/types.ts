// every provider must implement these, so pages never change when you switch
// types
import type { Credentials, Item, ItemInput, User } from '@/types';

export interface AuthService {
	signUp(data: Credentials): Promise<User | null>;
	signIn(data: Credentials): Promise<User | null>;
	signOut(): Promise<void>;
	getCurrentUser(): Promise<User | null>;
}

export interface ItemsService {
	list(): Promise<Item[]>;
	get(id: string): Promise<Item | null>;
	create(data: ItemInput): Promise<Item>;
	update(id: string, data: Partial<ItemInput>): Promise<Item>;
	remove(id: string): Promise<void>;
}
