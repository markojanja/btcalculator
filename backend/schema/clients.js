import * as z from "zod";
import { ClientStatus, Servers, Platforms } from "@prisma/client";

export const createClientSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name needs to be at least two characters long.")
    .max(50, "Name must not be longer than 50 characters."),
  status: z.enum(ClientStatus).optional(),
  server: z.enum(Servers),
  platform: z.array(z.enum(Platforms)).min(1),
});

export const updateClientSchema = createClientSchema.partial();
