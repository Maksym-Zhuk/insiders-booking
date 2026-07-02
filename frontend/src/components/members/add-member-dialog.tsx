"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { typeboxResolver } from "@hookform/resolvers/typebox";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AddMemberFields } from "@/components/members/add-member-fields";
import { addMemberSchema, type AddMemberInput } from "@/lib/validation/member.schema";
import { useAddMember } from "@/lib/hooks/use-members";
import { ApiError } from "@/lib/api";

const defaultValues: AddMemberInput = { email: "", role: "MEMBER" };

export function AddMemberDialog({ roomId }: { roomId: string }) {
  const [open, setOpen] = useState(false);
  const addMember = useAddMember(roomId);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<AddMemberInput>({
    resolver: typeboxResolver(addMemberSchema),
    defaultValues,
  });

  const onSubmit = (data: AddMemberInput) => {
    addMember.mutate(data, {
      onSuccess: () => {
        toast.success("Member added");
        setOpen(false);
        reset();
      },
      onError: (error) => {
        toast.error(error instanceof ApiError ? error.message : "Couldn't add member");
      },
    });
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) reset(defaultValues);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>Add member</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add member</DialogTitle>
          <DialogDescription>
            Invite a registered user by email and set their role.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <AddMemberFields register={register} control={control} errors={errors} />
          <DialogFooter>
            <Button type="submit" disabled={addMember.isPending}>
              Add member
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
