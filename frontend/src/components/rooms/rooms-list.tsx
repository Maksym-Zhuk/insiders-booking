"use client";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { RoomsGrid } from "@/components/rooms/rooms-grid";
import { RoomsEmptyState } from "@/components/rooms/rooms-empty-state";
import { useRooms } from "@/lib/hooks/use-rooms";

export function RoomsList() {
  const { data: rooms, isLoading, isError } = useRooms();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-36 rounded-xl" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Couldn&apos;t load rooms</EmptyTitle>
          <EmptyDescription>Check your connection and try again.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (!rooms || rooms.length === 0) {
    return <RoomsEmptyState />;
  }

  return <RoomsGrid rooms={rooms} />;
}
