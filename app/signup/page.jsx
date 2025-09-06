"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { signupAction } from "./actions/signupAction";

export default function SignUpPage() {
  const [state, signup] = useActionState(signupAction, undefined);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <Card className="w-96 max-w-md shadow-lg rounded-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold sm:text-3xl">Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          {/* General error */}
          {state?.errors?.general && (
            <p className="text-red-500 text-center mb-4">{state.errors.general}</p>
          )}

          <form action={signup} className="flex flex-col gap-4">
            {/* UID */}
            <div className="flex flex-col gap-2">
              <label htmlFor="uid" className="text-sm font-medium">User ID</label>
              <Input id="uid" name="uid" placeholder="Enter your UID" className="w-full rounded-md" />
              {state?.errors?.uid && (
                <p className="text-sm text-red-500">{state.errors.uid}</p>
              )}
            </div>

            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium">Name</label>
              <Input id="name" name="name" placeholder="Enter your name" className="w-full rounded-md" />
              {state?.errors?.name && (
                <p className="text-sm text-red-500">{state.errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input id="email" name="email" type="email" placeholder="Enter your email" className="w-full rounded-md" />
              {state?.errors?.email && (
                <p className="text-sm text-red-500">{state.errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-medium">Password</label>
              <Input id="password" name="password" type="password" placeholder="Enter your password" className="w-full rounded-md" />
              {state?.errors?.password && (
                <p className="text-sm text-red-500">{state.errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="confirmPassword" className="text-sm font-medium">Confirm Password</label>
              <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirm your password" className="w-full rounded-md" />
              {state?.errors?.confirmPassword && (
                <p className="text-sm text-red-500">{state.errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full font-semibold py-2 rounded-md transition-all">
              Sign Up
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Link href="/login">Already have an account? Login</Link>
        </CardFooter>
      </Card>
    </div>
  );
}
