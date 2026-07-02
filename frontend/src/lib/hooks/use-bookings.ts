import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { Booking } from "@/types/api";
import type { BookingInput } from "@/lib/validation/booking.schema";

export function useBookings(roomId: string) {
    return useQuery({
        queryKey: queryKeys.bookings(roomId),
        queryFn: () => api.get<Booking[]>(`/bookings?roomId=${roomId}`),
    });
}

function invalidateBookings(
    queryClient: ReturnType<typeof useQueryClient>,
    roomId: string,
) {
    queryClient.invalidateQueries({ queryKey: queryKeys.bookings(roomId) });
    queryClient.invalidateQueries({ queryKey: queryKeys.room(roomId) });
}

export function useCreateBooking(roomId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: BookingInput) =>
            api.post<Booking>("/bookings", { ...input, meetingRoomId: roomId }),
        onSuccess: () => invalidateBookings(queryClient, roomId),
    });
}

export function useUpdateBooking(roomId: string, bookingId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: BookingInput) =>
            api.patch<Booking>(`/bookings/${bookingId}`, input),
        onSuccess: () => invalidateBookings(queryClient, roomId),
    });
}

export function useDeleteBooking(roomId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (bookingId: string) => api.delete(`/bookings/${bookingId}`),
        onSuccess: () => invalidateBookings(queryClient, roomId),
    });
}

export function useToggleJoin(roomId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({
            bookingId,
            joined,
        }: {
            bookingId: string;
            joined: boolean;
        }) =>
            joined
                ? api.delete(`/bookings/${bookingId}/join`)
                : api.post<Booking>(`/bookings/${bookingId}/join`),
        onSuccess: () => invalidateBookings(queryClient, roomId),
    });
}

export function useBookingDetails() {
    return useMutation({
        mutationFn: (bookingId: string) =>
            api.get<Booking>(`/bookings/${bookingId}`),
    });
}
