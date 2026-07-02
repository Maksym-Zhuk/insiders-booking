import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { MeetingRoomDetail } from "@/types/api";

export function useRoom(id: string) {
    return useQuery({
        queryKey: queryKeys.room(id),
        queryFn: () => api.get<MeetingRoomDetail>(`/meeting-rooms/${id}`),
    });
}
