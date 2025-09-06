"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logoutAction() {
  console.log("test")
  cookies().delete("session");
  redirect("/login");
}
