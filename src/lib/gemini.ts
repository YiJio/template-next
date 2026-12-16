// server only, so the key never reaches the browser. call it from a route handler
// that checks the user, otherwise anyone can spend your quota
// packages
import 'server-only';
import { GoogleGenAI } from '@google/genai';

const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';

export async function generateText(prompt: string) {
	const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
	const response = await client.models.generateContent({ model: MODEL, contents: prompt });
	return response.text;
}
