"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field";
import { DateTimeField } from "@/components/bookings/date-time-field";
import { bookingResolver, type BookingInput } from "@/lib/validation/booking.schema";
import { useCreateBooking, useUpdateBooking } from "@/lib/hooks/use-bookings";
import { ApiError } from "@/lib/api";
import type { Booking } from "@/types/api";

function toLocalInput(iso: string) {
  return format(new Date(iso), "yyyy-MM-dd'T'HH:mm");
}

export function BookingFormDialog({
  roomId,
  booking,
  trigger,
}: {
  roomId: string;
  booking?: Booking;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const isEdit = !!booking;
  const createBooking = useCreateBooking(roomId);
  const updateBooking = useUpdateBooking(roomId, booking?.id ?? "");
  const mutation = isEdit ? updateBooking : createBooking;

  const defaultValues: BookingInput = {
    startTime: booking ? toLocalInput(booking.startTime) : "",
    endTime: booking ? toLocalInput(booking.endTime) : "",
    description: booking?.description ?? "",
  };

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<BookingInput>({
    resolver: bookingResolver,
    defaultValues,
  });

  const onSubmit = (data: BookingInput) => {
    const payload = {
      ...data,
      startTime: new Date(data.startTime).toISOString(),
      endTime: new Date(data.endTime).toISOString(),
    };
    mutation.mutate(payload, {
      onSuccess: () => {
        toast.success(isEdit ? "Booking updated" : "Booking created");
        setOpen(false);
        reset();
      },
      onError: (error) => {
        if (error instanceof ApiError && error.statusCode === 409) {
          setError("endTime", {
            message: "This slot conflicts with an existing booking",
          });
        }
        toast.error(error instanceof ApiError ? error.message : "Something went wrong");
      },
    });
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) reset(defaultValues);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit booking" : "New booking"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Update the booking time or notes." : "Reserve a time slot for this room."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <DateTimeField name="startTime" label="Start" control={control} error={errors.startTime} />
            <DateTimeField name="endTime" label="End" control={control} error={errors.endTime} />
            <Field data-invalid={!!errors.description}>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <Textarea id="description" className="resize-none" {...register("description")} />
              <FieldError errors={[errors.description]} />
            </Field>
          </FieldGroup>
          <DialogFooter className="border-t-0 bg-transparent">
            <Button type="submit" disabled={mutation.isPending}>
              {isEdit ? "Save changes" : "Create booking"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
