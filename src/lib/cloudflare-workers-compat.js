// Vercel compatibility layer for Base44's managed Cloudflare error reporter.
// Base44's reporter only needs environment values and a post-response task hook.
import { waitUntil } from "@vercel/functions";

export const env = process.env;
export { waitUntil };
