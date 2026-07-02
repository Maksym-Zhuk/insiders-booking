import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RoomFormDialog } from "@/components/rooms/room-form-dialog";

export function NewRoomButton() {
  return (
    <RoomFormDialog
      trigger={
        <Button>
          <PlusIcon data-icon="inline-start" />
          New room
        </Button>
      }
    />
  );
}
