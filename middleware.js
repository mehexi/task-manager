// middleware.js
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { decrypt } from "./lib/session"; // your session decrypt function

// Routes that should be accessible only by non-logged-in users
const publicOnlyRoutes = ["/login", "/signup"];

export default async function middleware(req) {
  const path = req.nextUrl.pathname;

  let session = null;
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("session")?.value;
    if (sessionCookie) {
      session = await decrypt(sessionCookie);
    }
  } catch (err) {
    console.error("Failed to decrypt session:", err);
  }

  // Non-logged-in users: allow access to /login and /signup
  if (publicOnlyRoutes.includes(path)) {
    if (session && session.userId) {
      // Logged-in user trying to access login/signup → redirect to home
      return NextResponse.redirect(new URL("/", req.nextUrl));
    }
    return NextResponse.next(); // Non-logged-in user can access
  }

  // All other routes require login
  if (!session || !session.userId) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"], // apply to all routes except static
};
