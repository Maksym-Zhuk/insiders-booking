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
import { RoomFields } from "@/components/rooms/room-fields";
import { roomSchema, type RoomInput } from "@/lib/validation/room.schema";
import { useCreateRoom, useUpdateRoom } from "@/lib/hooks/use-rooms";
import { ApiError } from "@/lib/api";
import type { MeetingRoom } from "@/types/api";

export function RoomFormDialog({
  room,
  trigger,
}: {
  room?: MeetingRoom;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const isEdit = !!room;
  const createRoom = useCreateRoom();
  const updateRoom = useUpdateRoom(room?.id ?? "");
  const mutation = isEdit ? updateRoom : createRoom;

  const defaultValues: RoomInput = {
    name: room?.name ?? "",
    description: room?.description ?? "",
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RoomInput>({
    resolver: typeboxResolver(roomSchema),
    defaultValues,
  });

  const onSubmit = (data: RoomInput) => {
    mutation.mutate(data, {
      onSuccess: () => {
        toast.success(isEdit ? "Room updated" : "Room created");
        setOpen(false);
        reset();
      },
      onError: (error) => {
        toast.error(error instanceof ApiError ? error.message : "Something went wrong");
      },
    });
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) reset(defaultValues);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit room" : "New room"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Update the room's details." : "Create a new meeting room."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <RoomFields register={register} errors={errors} />
          <DialogFooter className="border-t-0 bg-transparent">
            <Button type="submit" disabled={mutation.isPending}>
              {isEdit ? "Save changes" : "Create room"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
