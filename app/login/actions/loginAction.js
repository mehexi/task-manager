"use server"

import bcrypt from "bcryptjs"
import { z } from "zod"
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { createSession } from "@/lib/session";

const loginSchema = z.object({
  userID: z
    .string()
    .regex(/^\d+$/, { message: "User ID must be numeric" })
    .min(5, { message: "User ID must be at least 5 digits" })
    .max(10, { message: "User ID must be at most 10 digits" })
    .trim(),
  password: z
    .string()
    .min(6, { message: "Password must be 6 characters" })
    .trim(),
})

export async function login(prevState, formData) {
  const result = loginSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors
    };
  }

  const { userID, password } = result.data;

  const user = await prisma.user.findUnique({
    where: { uid: Number(userID) }
  });

  if (!user) {
    return {
      errors: { password: ["UID or password is incorrect."] },
    };
  }

  // Compare password
  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return {
      errors: { password: ["UID or password is incorrect."] },
    };
  }

  const userObject = {
    id: user.id,
    role: user.role
  };

  console.log(userObject)
  await createSession(userObject);

  redirect("/");
}
