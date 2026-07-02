"use client";

import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookingRow } from "@/components/bookings/booking-row";
import type { Booking, MemberRoomWithMember } from "@/types/api";

export function BookingsTable({
  bookings,
  roomId,
  isAdmin,
  members,
  userId,
}: {
  bookings: Booking[];
  roomId: string;
  isAdmin: boolean;
  members?: MemberRoomWithMember[];
  userId?: string;
}) {
  const nameFor = (bookingUserId: string) =>
    bookingUserId === userId
      ? "You"
      : members?.find((m) => m.memberId === bookingUserId)?.member.name ?? "Unknown";

  const sorted = [...bookings].sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
  );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Start</TableHead>
          <TableHead>End</TableHead>
          <TableHead>Booked by</TableHead>
          <TableHead>Attendees</TableHead>
          <TableHead>Notes</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map((booking) => (
          <BookingRow
            key={booking.id}
            booking={booking}
            roomId={roomId}
            bookedByName={nameFor(booking.userId)}
            canModify={isAdmin}
            isJoined={booking.participants.some((p) => p.id === userId)}
          />
        ))}
      </TableBody>
    </Table>
  );
}
