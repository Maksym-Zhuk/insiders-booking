import { Type, type Static } from "@sinclair/typebox";
import "./setup";

export const roomSchema = Type.Object({
    name: Type.String({ minLength: 1, error: "Name is required" }),
    description: Type.Optional(Type.String()),
});
export type RoomInput = Static<typeof roomSchema>;
