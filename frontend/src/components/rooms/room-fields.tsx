"use client";

import type { UseFormRegister, FieldErrors } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field";
import type { RoomInput } from "@/lib/validation/room.schema";

export function RoomFields({
  register,
  errors,
  disabled = false,
  idPrefix = "",
  textareaClassName = "resize-none",
}: {
  register: UseFormRegister<RoomInput>;
  errors: FieldErrors<RoomInput>;
  disabled?: boolean;
  idPrefix?: string;
  textareaClassName?: string;
}) {
  const nameId = `${idPrefix}name`;
  const descriptionId = `${idPrefix}description`;

  return (
    <FieldGroup>
      <Field data-invalid={!!errors.name}>
        <FieldLabel htmlFor={nameId}>Name</FieldLabel>
        <Input
          id={nameId}
          disabled={disabled}
          aria-invalid={!!errors.name}
          {...register("name")}
        />
        <FieldError errors={[errors.name]} />
      </Field>
      <Field data-invalid={!!errors.description}>
        <FieldLabel htmlFor={descriptionId}>Description</FieldLabel>
        <Textarea
          id={descriptionId}
          disabled={disabled}
          className={textareaClassName}
          {...register("description")}
        />
        <FieldError errors={[errors.description]} />
      </Field>
    </FieldGroup>
  );
}
