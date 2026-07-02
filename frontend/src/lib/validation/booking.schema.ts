import { Type, type Static } from "@sinclair/typebox";
import { typeboxResolver } from "@hookform/resolvers/typebox";
import type { Resolver } from "react-hook-form";
import "./setup";

export const bookingSchema = Type.Object({
    startTime: Type.String({ minLength: 1, error: "Start time is required" }),
    endTime: Type.String({ minLength: 1, error: "End time is required" }),
    description: Type.Optional(Type.String()),
});
export type BookingInput = Static<typeof bookingSchema>;

export const bookingResolver: Resolver<BookingInput> = async (
    values,
    context,
    options,
) => {
    const result = await typeboxResolver(bookingSchema)(
        values,
        context,
        options,
    );
    if (
        Object.keys(result.errors).length === 0 &&
        new Date(values.endTime) <= new Date(values.startTime)
    ) {
        return {
            values: {},
            errors: {
                endTime: {
                    type: "custom",
                    message: "End time must be after start time",
                },
            },
        };
    }
    return result;
};
