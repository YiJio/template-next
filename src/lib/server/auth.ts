// packages
import 'server-only';

// REPLACE with your real session check (Clerk, Firebase Admin, Supabase, your own cookie).
// development gets a demo user; production refuses everything until you do
export async function getUserId(request: Request): Promise<string | null> {
	void request;
	return process.env.NODE_ENV === 'development' ? 'demo-user' : null;
}
