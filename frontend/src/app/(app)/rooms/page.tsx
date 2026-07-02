import { NewRoomButton } from "@/components/rooms/new-room-button";
import { RoomsList } from "@/components/rooms/rooms-list";

export default function RoomsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Meeting rooms</h1>
          <p className="text-sm text-muted-foreground">Rooms you own or belong to.</p>
        </div>
        <NewRoomButton />
      </div>
      <RoomsList />
    </div>
  );
}
