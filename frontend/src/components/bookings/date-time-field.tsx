"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { DateTimePicker } from "@/components/ui/datetime-picker";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import type { BookingInput } from "@/lib/validation/booking.schema";

export function DateTimeField({
  name,
  label,
  control,
  error,
}: {
  name: "startTime" | "endTime";
  label: string;
  control: Control<BookingInput>;
  error?: FieldErrors<BookingInput>[keyof BookingInput];
}) {
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <DateTimePicker
            id={name}
            value={field.value}
            onChange={field.onChange}
            aria-invalid={!!error}
          />
        )}
      />
      <FieldError errors={[error]} />
    </Field>
  );
}
