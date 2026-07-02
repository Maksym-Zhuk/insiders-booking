import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { BookingFormDialog } from "@/components/bookings/booking-form-dialog";

export function BookingsEmpty({ roomId, isAdmin }: { roomId: string; isAdmin: boolean }) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PlusIcon />
        </EmptyMedia>
        <EmptyTitle>No bookings yet</EmptyTitle>
        <EmptyDescription>
          {isAdmin
            ? "Create the first booking for this room."
            : "No bookings have been created yet."}
        </EmptyDescription>
      </EmptyHeader>
      {isAdmin && (
        <EmptyContent>
          <BookingFormDialog roomId={roomId} trigger={<Button>New booking</Button>} />
        </EmptyContent>
      )}
    </Empty>
  );
}
