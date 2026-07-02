"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RoomDetailsForm } from "@/components/rooms/room-details-form";
import { DeleteRoomDialog } from "@/components/rooms/delete-room-dialog";
import type { MeetingRoom } from "@/types/api";

export function RoomSettings({
  room,
  isAdmin,
  isOwner,
}: {
  room: MeetingRoom;
  isAdmin: boolean;
  isOwner: boolean;
}) {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-6">
      <RoomDetailsForm room={room} isAdmin={isAdmin} />

      {isOwner && (
        <Card className="border-destructive/30">
          <CardHeader>
            <CardTitle>Danger zone</CardTitle>
            <CardDescription>
              Deleting this room removes all its bookings and members permanently.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <DeleteRoomDialog
              roomId={room.id}
              roomName={room.name}
              onDeleted={() => router.push("/rooms")}
              trigger={<Button variant="destructive">Delete room</Button>}
            />
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
