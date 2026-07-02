"use client";

import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableSkeleton } from "@/components/common/table-skeleton";
import { BookingFormDialog } from "@/components/bookings/booking-form-dialog";
import { BookingsTable } from "@/components/bookings/bookings-table";
import { BookingsEmpty } from "@/components/bookings/bookings-empty";
import { useBookings } from "@/lib/hooks/use-bookings";
import { useMembers } from "@/lib/hooks/use-members";
import { useAuth } from "@/lib/hooks/use-auth";

export function BookingsList({ roomId, isAdmin }: { roomId: string; isAdmin: boolean }) {
  const userId = useAuth().user?.id;
  const { data: bookings, isLoading } = useBookings(roomId);
  const { data: members } = useMembers(roomId);

  if (isLoading) {
    return <TableSkeleton />;
  }

  return (
    <div className="flex flex-col gap-4">
      {isAdmin && (
        <div className="flex justify-end">
          <BookingFormDialog
            roomId={roomId}
            trigger={
              <Button>
                <PlusIcon data-icon="inline-start" />
                New booking
              </Button>
            }
          />
        </div>
      )}

      {(bookings ?? []).length === 0 ? (
        <BookingsEmpty roomId={roomId} isAdmin={isAdmin} />
      ) : (
        <BookingsTable
          bookings={bookings ?? []}
          roomId={roomId}
          isAdmin={isAdmin}
          members={members}
          userId={userId}
        />
      )}
    </div>
  );
}
