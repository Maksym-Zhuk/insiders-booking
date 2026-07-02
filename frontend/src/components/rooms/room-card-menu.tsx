"use client";

import { MoreVerticalIcon, PencilIcon, TrashIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RoomFormDialog } from "@/components/rooms/room-form-dialog";
import { DeleteRoomDialog } from "@/components/rooms/delete-room-dialog";
import type { MeetingRoom } from "@/types/api";

export function RoomCardMenu({ room }: { room: MeetingRoom }) {
  const preventDefault = (e: Event) => e.preventDefault();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Room actions">
          <MoreVerticalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <RoomFormDialog
            room={room}
            trigger={
              <DropdownMenuItem onSelect={preventDefault}>
                <PencilIcon data-icon="inline-start" />
                Edit
              </DropdownMenuItem>
            }
          />
          <DeleteRoomDialog
            roomId={room.id}
            roomName={room.name}
            trigger={
              <DropdownMenuItem variant="destructive" onSelect={preventDefault}>
                <TrashIcon data-icon="inline-start" />
                Delete
              </DropdownMenuItem>
            }
          />
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
