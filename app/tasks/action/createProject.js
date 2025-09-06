"use server"

import { getUser } from "@/actions/getUser";
import prisma from "@/lib/prisma";
import z from "zod";

const createProjectSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  profileName: z.string().min(1, "Profile name is required"),
  amount: z
    .number({ invalid_type_error: "Amount must be a number" })
    .positive("Amount must be greater than 0"),
  clientName: z.string().min(1, "Client name is required"),
  orderId: z.string().min(1, "Order ID is required"),
  deliveryLastTime: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Delivery Last Time must be a valid datetime",
    }),
  description: z.string().optional(),
  teamId: z.string().optional(),
});

export default async function createProject(prevState, formData) {
  try {
    const user = await getUser();
    if (!user) {
      return { success: false, error: "User not found" };
    }

    const result = createProjectSchema.safeParse({
      ...Object.fromEntries(formData),
      amount: parseFloat(formData.get("amount")),
    });

    if (!result.success) {
      return {
        errors: result.error.flatten().fieldErrors,
      };
    }

    const { name, profileName, amount, clientName, deliveryLastTime, description, teamId, orderId } = result.data;

    const deliveryAmount = amount * 0.2;
    const deliveryDate = new Date(deliveryLastTime);

    const newProject = await prisma.project.create({
      data: {
        name,
        profileName,
        amount,
        clientName,
        orderId,
        deliveryAmount,
        deliveryLastTime: deliveryDate,
        description,
        teamId: teamId || undefined,
        createdById: user.id,
      },
    });

    return {
      success: true,
      data: newProject,
    };
  } catch (error) {
    console.log(error);
    return { success: false };
  }
}
