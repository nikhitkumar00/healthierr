import { Weight, WeightData } from "@/types/dbtypes";
import PocketBase from "pocketbase";

/**
 * PocketBase Client instance
 * Configured with the URL from environment variables
 */
export const pb = new PocketBase(import.meta.env.VITE_POCKETBASE_URL);
pb.autoCancellation(false);

/**
 * ------------------------- @AUTHENTICATIONFUNCTIONS -------------------------
 */

/**
 * Logs the user in using email and password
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
 * Signs the user up by creating a new account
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
 * Logs the user out by clearing the authentication store
 */
export function logout(): void {
  pb.authStore.clear();
}

/**
 * ------------------------- @CRUDOPERATIONS -------------------------
 */

/**
 * Fetches the height of the authenticated user
 * @returns The user's height or undefined if the user is not authenticated
 */
export const userHeight = pb
  .collection("users")
  .getOne(pb.authStore.record?.id as string)
  .then((user) => user?.height);

/**
 * Fetches the weights of the authenticated user
 * @returns An array of weight entries or undefined if the user is not authenticated
 */
export async function fetchUserWeights(): Promise<WeightData[]> {
  return pb
    .collection("weight_tracker")
    .getFullList<Weight>({ sort: "-date" })
    .then(async (weights) => {
      const _userHeight = parseFloat(await userHeight) / 100;

      return weights.map((entry, index, arr) => {
        const weightNumber = parseFloat(entry.weight);
        const bmi = weightNumber / (_userHeight * _userHeight);
        const nextWeight = index < arr.length - 1 ? parseFloat(arr[index + 1].weight) : null;
        const change = nextWeight !== null ? weightNumber - nextWeight : null;

        return {
          id: entry.id,
          date: entry.date,
          weight: weightNumber,
          bmi: parseFloat(bmi.toFixed(2)),
          change: change !== null ? parseFloat(change.toFixed(2)) : null,
        };
      });
    });
}
/**
 * Adds a new weight entry for the authenticated user
 * @param date - Date of the weight entry
 * @param weight - Weight of the user
 * @returns A promise that resolves to the newly created weight entry
 */
export async function addWeight(date: Date, weight: number) {
  return pb.collection("weight_tracker").create({ date, weight, user: pb.authStore.record?.id as string });
}
