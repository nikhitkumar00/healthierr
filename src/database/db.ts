import PocketBase from "pocketbase";

/**
 * PocketBase Client instance
 * Configured with the URL from environment variables
 */
export const pb = new PocketBase(import.meta.env.VITE_POCKETBASE_URL);
pb.autoCancellation(false);
