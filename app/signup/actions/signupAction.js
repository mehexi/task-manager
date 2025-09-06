"use server"
import prisma from "@/lib/prisma";
import { z } from "zod"
import bcrypt from "bcryptjs"

const signupSchema = z.object({
  uid: z.string().min(1, "UID is required").regex(/^\d+$/, "UID must be numeric"),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Confirm your password"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// Server action
export async function signupAction(prevState, formData) {
  const result = signupSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors
    };
  }

  const { uid, name, email, password } = result.data;

  // Check if UID or email already exists
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [
        { uid: Number(uid) },
        { email }
      ]
    }
  });

  if (existingUser) {
    const errors = {};
    if (existingUser.uid === Number(uid)) errors.uid = ["UID already taken"];
    if (existingUser.email === email) errors.email = ["Email already registered"];
    return { errors };
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await prisma.user.create({
    data: {
      uid: Number(uid),
      name,
      email,
      password: hashedPassword
    }
  });

  const userObject = {
    id: user.id,
    role: user.role
  }

  await createSession(userObject);

  redirect("/");
}

