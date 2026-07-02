import { Type, type Static } from "@sinclair/typebox";
import "./setup";

export const loginSchema = Type.Object({
    email: Type.String({ format: "email", error: "Invalid email" }),
    password: Type.String({ minLength: 1, error: "Password is required" }),
});
export type LoginInput = Static<typeof loginSchema>;

export const registerSchema = Type.Object({
    username: Type.String({ minLength: 1, error: "Name is required" }),
    email: Type.String({ format: "email", error: "Invalid email" }),
    password: Type.String({
        minLength: 8,
        error: "Password must be at least 8 characters",
    }),
});
export type RegisterInput = Static<typeof registerSchema>;
