"use client";

import { format } from "date-fns";
import { toast } from "sonner";
import {
  EyeIcon,
  PencilIcon,
  TrashIcon,
  UserCheckIcon,
  UserPlusIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { BookingFormDialog } from "@/components/bookings/booking-form-dialog";
import { BookingViewDialog } from "@/components/bookings/booking-view-dialog";
import { useDeleteBooking, useToggleJoin } from "@/lib/hooks/use-bookings";
import type { Booking } from "@/types/api";

export function BookingRow({
  booking,
  roomId,
  bookedByName,
  canModify,
  isJoined,
}: {
  booking: Booking;
  roomId: string;
  bookedByName: string;
  canModify: boolean;
  isJoined: boolean;
}) {
  const deleteBooking = useDeleteBooking(roomId);
  const toggleJoin = useToggleJoin(roomId);

  const handleToggleJoin = () =>
    toggleJoin.mutate(
      { bookingId: booking.id, joined: isJoined },
      {
        onSuccess: () => toast.success(isJoined ? "Left booking" : "Joined booking"),
        onError: () => toast.error("Action failed"),
      },
    );

  const handleDelete = () =>
    deleteBooking.mutate(booking.id, {
      onSuccess: () => toast.success("Booking deleted"),
      onError: () => toast.error("Delete failed"),
    });

  return (
    <TableRow className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-300">
      <TableCell className="whitespace-nowrap">
        {format(new Date(booking.startTime), "PP p")}
      </TableCell>
      <TableCell className="whitespace-nowrap">
        {format(new Date(booking.endTime), "PP p")}
      </TableCell>
      <TableCell>{bookedByName}</TableCell>
      <TableCell>{booking.participants.length}</TableCell>
      <TableCell className="max-w-48 truncate">{booking.description || "—"}</TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end gap-1">
          <Button
            variant={isJoined ? "secondary" : "outline"}
            size="sm"
            disabled={toggleJoin.isPending}
            onClick={handleToggleJoin}
          >
            {isJoined ? (
              <UserCheckIcon data-icon="inline-start" />
            ) : (
              <UserPlusIcon data-icon="inline-start" />
            )}
            {isJoined ? "Joined" : "Join"}
          </Button>
          <BookingViewDialog
            bookingId={booking.id}
            trigger={
              <Button variant="ghost" size="icon-sm" aria-label="View booking">
                <EyeIcon />
              </Button>
            }
          />
          {canModify && (
            <>
              <BookingFormDialog
                roomId={roomId}
                booking={booking}
                trigger={
                  <Button variant="ghost" size="icon-sm" aria-label="Edit booking">
                    <PencilIcon />
                  </Button>
                }
              />
              <ConfirmDialog
                trigger={
                  <Button variant="ghost" size="icon-sm" aria-label="Delete booking">
                    <TrashIcon />
                  </Button>
                }
                title="Delete this booking?"
                description="This cannot be undone."
                onConfirm={handleDelete}
              />
            </>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
