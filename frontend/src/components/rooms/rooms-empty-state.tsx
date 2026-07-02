import { DoorOpenIcon } from "lucide-react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { NewRoomButton } from "@/components/rooms/new-room-button";

export function RoomsEmptyState() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <DoorOpenIcon />
        </EmptyMedia>
        <EmptyTitle>No rooms yet</EmptyTitle>
        <EmptyDescription>
          Create your first meeting room to start booking time slots.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <NewRoomButton />
      </EmptyContent>
    </Empty>
  );
}
