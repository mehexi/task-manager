"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login } from "./actions/loginAction";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function Page() {
  const [state, loginAction] = useActionState(login, undefined);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <Card className="w-96 max-w-md shadow-lg rounded-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold sm:text-3xl">Login to Notepad</CardTitle>
        </CardHeader>
        <CardContent className="">
          <form action={loginAction} className="flex flex-col gap-4">
            {/* User ID input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="userID" className="text-sm font-medium">
                User ID
              </label>
              <Input
                id="userID"
                name="userID"
                placeholder="Enter your User ID"
                className="w-full rounded-md"
              />
              {state?.errors?.userID && (
                <p className="text-sm text-red-500">{state.errors.userID}</p>
              )}
            </div>
            {/* Password input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-md"
              />
              {state?.errors?.password && (
                <p className="text-sm text-red-500">{state.errors.password}</p>
              )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Link href='/signup'>Sign Up</Link>
        </CardFooter>
      </Card>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      disabled={pending}
      type="submit"
      className="w-full font-semibold py-2 rounded-md transition-all"
    >
      {pending ? "Logging in..." : "Login"}
    </Button>
  );
}
