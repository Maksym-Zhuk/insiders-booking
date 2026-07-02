"use client";

import { useForm } from "react-hook-form";
import { typeboxResolver } from "@hookform/resolvers/typebox";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RoomFields } from "@/components/rooms/room-fields";
import { roomSchema, type RoomInput } from "@/lib/validation/room.schema";
import { useUpdateRoom } from "@/lib/hooks/use-rooms";
import { ApiError } from "@/lib/api";
import type { MeetingRoom } from "@/types/api";

export function RoomDetailsForm({ room, isAdmin }: { room: MeetingRoom; isAdmin: boolean }) {
  const updateRoom = useUpdateRoom(room.id);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RoomInput>({
    resolver: typeboxResolver(roomSchema),
    defaultValues: { name: room.name, description: room.description ?? "" },
  });

  const onSubmit = (data: RoomInput) => {
    updateRoom.mutate(data, {
      onSuccess: () => toast.success("Room updated"),
      onError: (error) =>
        toast.error(error instanceof ApiError ? error.message : "Update failed"),
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Room details</CardTitle>
        <CardDescription>
          {isAdmin
            ? "Update the room's name and description."
            : "Only room admins can edit these details."}
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardContent>
          <RoomFields
            register={register}
            errors={errors}
            disabled={!isAdmin}
            idPrefix="settings-"
            textareaClassName="min-h-32 resize-none"
          />
        </CardContent>
        {isAdmin && (
          <CardFooter className="border-t-0">
            <Button type="submit" disabled={updateRoom.isPending}>
              Save changes
            </Button>
          </CardFooter>
        )}
      </form>
    </Card>
  );
}
