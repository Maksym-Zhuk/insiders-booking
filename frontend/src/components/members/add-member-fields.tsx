"use client";

import { Controller, type Control, type UseFormRegister, type FieldErrors } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field";
import { RoleSelect } from "@/components/members/role-select";
import type { AddMemberInput } from "@/lib/validation/member.schema";

export function AddMemberFields({
  register,
  control,
  errors,
}: {
  register: UseFormRegister<AddMemberInput>;
  control: Control<AddMemberInput>;
  errors: FieldErrors<AddMemberInput>;
}) {
  return (
    <FieldGroup>
      <Field data-invalid={!!errors.email}>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" type="email" aria-invalid={!!errors.email} {...register("email")} />
        <FieldError errors={[errors.email]} />
      </Field>
      <Field data-invalid={!!errors.role}>
        <FieldLabel htmlFor="role">Role</FieldLabel>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <RoleSelect
              id="role"
              className="w-full"
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <FieldError errors={[errors.role]} />
      </Field>
    </FieldGroup>
  );
}
