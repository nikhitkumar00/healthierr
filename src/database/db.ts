import { Weight } from "@/types/dbtypes";
import PocketBase from "pocketbase";

/**
 * PocketBase Client instance
 * Configured with the URL from environment variables
 */
export const pb = new PocketBase(import.meta.env.VITE_POCKETBASE_URL);
pb.autoCancellation(true);

/**
 * ------------------------- @AUTHENTICATIONFUNCTIONS -------------------------
 */

/**
 * Login the user using email and password
 * @param email - User's email
 * @param password - User's password
 * @returns Authentication data or undefined if the login fails
 */
export async function login(email: string, password: string) {
  try {
    return pb.collection("users").authWithPassword(email, password);
  } catch (error) {
    console.error("Login failed:", error);
  }
}

/**
 * Signup the user by creating a new account
 * @param email - User's email
 * @param password - User's password
 * @param passwordConfirm - Confirmation of user's password
 * @returns Newly created user data or undefined if the signup fails
 */
export async function signup(email: string, password: string, passwordConfirm: string) {
  try {
    return pb.collection("users").create({ email, password, passwordConfirm });
  } catch (error) {
    console.error("Signup failed:", error);
  }
}

/**
 * Logout the user by clearing the authentication store
 */
export function logout() {
  pb.authStore.clear();
}

/**
 * ------------------------- @CRUDOPERATIONS -------------------------
 */

/**
 * Get all user weights from the 'weight_tracker' collection
 * Sorted by date in descending order
 * @returns A promise that resolves to an array of Weight objects
 */
export const userWeights: Promise<Weight[]> = pb.collection("weight_tracker").getFullList<Weight>({ sort: "-date" });

/**
 * Fetch the height of the authenticated user
 */
export const userHeight = pb
  .collection("users")
  .getOne(pb.authStore.record?.id as string)
  .then((user) => user.height);

export async function addWeight(date: Date, weight: number) {
  return pb.collection("weight_tracker").create({ date, weight, user: pb.authStore.record?.id as string });
}
