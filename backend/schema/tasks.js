import { z } from "zod";
import { Status, Priority } from "@prisma/client";

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Needs to be at least one character long.")
    .max(150, "Must not be longer than 150 characters"),
  description: z.string().max(50000),
  status: z.enum(Status).optional(),
  priority: z.enum(Priority).optional(),
  client: z.uuid("Please select a client."),
});

export const editTaskSchema = createTaskSchema.partial().extend({
  id: z.uuid(),
  client: z.uuid("Please select a client.").nullish(),
  userId: z.uuid().optional(),
});
