"use server";
import { getUser } from "@/actions/getUser";
import prisma from "@/lib/prisma";

export async function getUserProjects() {
  try {
    const user = await getUser();

    if (!user) {
      throw new Error("User not found");
    }

    const userProjects = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        Project: {
          include: {
            tasks: true,
          },
        },
        team: {
          select: {
            projects: {
              include: {
                tasks: true,
              },
            },
          },
        },
      },
    });

    return userProjects;
  } catch (error) {
    console.error("Error fetching user projects:", error);
    return null;
  }
}
