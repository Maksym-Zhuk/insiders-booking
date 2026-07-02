import { format } from "date-fns";
import { CalendarClockIcon, ClockIcon, FileTextIcon } from "lucide-react";
import type { Booking } from "@/types/api";

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border bg-muted/30 px-3 py-2.5">
      <span className="mt-0.5 text-muted-foreground">{icon}</span>
      <div className="min-w-0">
        <div className="text-xs font-medium text-muted-foreground">{label}</div>
        <div className="text-sm">{children}</div>
      </div>
    </div>
  );
}

export function BookingInfo({ booking }: { booking: Booking }) {
  return (
    <div className="flex flex-col gap-2">
      <InfoRow icon={<CalendarClockIcon className="size-4" />} label="Start">
        {format(new Date(booking.startTime), "PPp")}
      </InfoRow>
      <InfoRow icon={<ClockIcon className="size-4" />} label="End">
        {format(new Date(booking.endTime), "PPp")}
      </InfoRow>
      {booking.description && (
        <InfoRow icon={<FileTextIcon className="size-4" />} label="Notes">
          {booking.description}
        </InfoRow>
      )}
    </div>
  );
}
