"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BookingInfo } from "@/components/bookings/booking-info";
import { BookingParticipants } from "@/components/bookings/booking-participants";
import { useBookingDetails } from "@/lib/hooks/use-bookings";
import { ApiError } from "@/lib/api";
import type { Booking } from "@/types/api";

export function BookingViewDialog({
  bookingId,
  trigger,
}: {
  bookingId: string;
  trigger: React.ReactNode;
}) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const bookingDetails = useBookingDetails();

  const handleOpenChange = (open: boolean) => {
    if (open && !booking) {
      bookingDetails.mutate(bookingId, {
        onSuccess: setBooking,
        onError: (error) =>
          toast.error(error instanceof ApiError ? error.message : "Couldn't load booking"),
      });
    }
  };

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Booking details</DialogTitle>
          <DialogDescription>Read-only view.</DialogDescription>
        </DialogHeader>
        {booking && (
          <div className="flex flex-col gap-3">
            <BookingInfo booking={booking} />
            <BookingParticipants participants={booking.participants} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
