"use server"

import prisma from "@/lib/prisma"
import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"

export async function getUser() {
  try {
    const session = await getSession()
    if (!session) {
      redirect("/login")
    }
    const currentUser = await prisma.user.findUnique({
      where: { id: session.userId.id }
    })
    if (!currentUser) {
      redirect("/login")
    }

    return currentUser
  } catch (error) {
    console.log(error)
    redirect("/login")
  }
}
