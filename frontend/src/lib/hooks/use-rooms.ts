import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { MeetingRoom } from "@/types/api";
import type { RoomInput } from "@/lib/validation/room.schema";

export function useRooms() {
    return useQuery({
        queryKey: queryKeys.rooms,
        queryFn: () => api.get<MeetingRoom[]>("/meeting-rooms"),
    });
}

export function useCreateRoom() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: RoomInput) =>
            api.post<MeetingRoom>("/meeting-rooms", input),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: queryKeys.rooms }),
    });
}

export function useUpdateRoom(id: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: RoomInput) =>
            api.patch<MeetingRoom>(`/meeting-rooms/${id}`, input),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.rooms });
            queryClient.invalidateQueries({ queryKey: queryKeys.room(id) });
        },
    });
}

export function useDeleteRoom() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => api.delete(`/meeting-rooms/${id}`),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: queryKeys.rooms }),
    });
}
