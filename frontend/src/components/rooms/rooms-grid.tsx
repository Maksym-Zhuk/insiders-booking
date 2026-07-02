import { RoomCard } from "@/components/rooms/room-card";
import type { MeetingRoom } from "@/types/api";

export function RoomsGrid({ rooms }: { rooms: MeetingRoom[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rooms.map((room) => (
        <div
          key={room.id}
          className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-300"
        >
          <RoomCard room={room} />
        </div>
      ))}
    </div>
  );
}
