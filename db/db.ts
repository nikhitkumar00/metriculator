import PocketBase from "pocketbase";

export const pb = new PocketBase("https://your-instance.example");

export const isUserValid = pb.authStore.isValid;
const user = "your-user-id";

export async function login(email: string, password: string) {
  await pb.collection("users").authWithPassword(email, password);
}

export async function signin(email: string, password: string) {
  await pb.collection("users").create({ username: email, password: password, passwordConfirm: password });
}

export function logout() {
  pb.authStore.clear();
}

export async function getWeights() {
  const weights = await pb.collection("weight_tracker").getFullList({ sort: "-date" });
  return weights;
}

export async function addWeight(weight: number, date: string) {
  await pb.collection("weight_tracker").create({
    weight: weight,
    date: date + " 00:00:00.000Z",
    user: user,
  });
}
