import { User, Weight } from "@/types/dbtypes";
import PocketBase from "pocketbase";

/**
 * PocketBase Client instance
 */
export const pb = new PocketBase("https://vertical-satisfied.pockethost.io");

/**
 *
 * ------------------------- AUTHENTICATION FUNCTIONS -------------------------
 *
 */

/**
 * Login the user
 * @param email
 * @param password
 */
export async function login(email: string, password: string) {
  try {
    const authData = await pb.collection("users").authWithPassword(email, password);
    return authData;
  } catch (error) {
    console.error(error);
  }
}

/**
 * Signup the user
 * @param email
 * @param password
 * @param passwordConfirm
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
 * ------------------------- CRUD OPERATIONS -------------------------
 *
 */

/**
 * Get all user weights
 */
export async function getWeights(): Promise<Weight[]> {
  return await pb.collection("weight_tracker").getFullList<Weight>({ sort: "-date" });
}

export async function getUserInfo(): Promise<User> {
  const userId = pb.authStore.model?.id;
  if (!userId) {
    throw new Error("User is not authenticated");
  }
  return await pb.collection("users").getOne(userId);
}
