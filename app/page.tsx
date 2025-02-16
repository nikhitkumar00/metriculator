import { redirect } from "next/navigation";

export default async function Home() {
  // if (await pb.authStore.isValid) {
  redirect("/dashboard");
  // }
  // redirect("/login");
}
