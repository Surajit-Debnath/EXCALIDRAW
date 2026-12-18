import { z } from "zod";

export const CreateUserSchema = z.object({
    email: z.string()
        .email("Invalid email address")
        .max(254),

    password: z.string()
        .min(8, "Password must contain at least 8 characters")
        .max(72),

    name: z.string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
        .max(50)
});

export const SigninSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required")
});

export const CreateRoomSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "Room name must contain at least 3 characters")
        .max(50)
});