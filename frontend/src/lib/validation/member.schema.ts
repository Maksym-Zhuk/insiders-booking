import { Type, type Static } from "@sinclair/typebox";
import "./setup";

export const addMemberSchema = Type.Object({
    email: Type.String({ format: "email", error: "Invalid email" }),
    role: Type.Union([Type.Literal("ADMIN"), Type.Literal("MEMBER")]),
});
export type AddMemberInput = Static<typeof addMemberSchema>;
