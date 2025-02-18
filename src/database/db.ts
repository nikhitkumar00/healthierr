import { Weight } from "@/types/dbtypes";
import PocketBase from "pocketbase";

/**
 * PocketBase Client instance
 */
export const pb = new PocketBase(import.meta.env.VITE_POCKETBASE_URL);

/**
 *
 * ------------------------- @AUTHENTICATIONFUNCTIONS -------------------------
 *
 */

/**
 * Login the user
 */
export async function login(email: string, password: string) {
  try {
    return await pb.collection("users").authWithPassword(email, password);
  } catch (error) {
    console.error(error);
  }
}

/**
 * Signup the user
 */
export async function signup(email: string, password: string, passwordConfirm: string) {
  await pb.collection("users").create({ email: email, password: password, passwordConfirm: passwordConfirm });
}

/**
 * Logout the user
 */
export function logout() {
  pb.authStore.clear();
}

/**
 *
 * ------------------------- @CRUDOPERATIONS -------------------------
 *
 */

/**
 * Get all user weights
 */
export async function getWeights(): Promise<Weight[]> {
  return await pb.collection("weight_tracker").getFullList<Weight>({ sort: "-date" });
}

export async function getHeight() {
  const user = await pb.collection("users").getOne(pb.authStore.model?.id as string);
  return user.height;
}
