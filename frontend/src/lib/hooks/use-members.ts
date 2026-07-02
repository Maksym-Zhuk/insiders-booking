import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { MemberRoomWithMember, Role } from "@/types/api";
import type { AddMemberInput } from "@/lib/validation/member.schema";

export function useMembers(roomId: string) {
    return useQuery({
        queryKey: queryKeys.members(roomId),
        queryFn: () =>
            api.get<MemberRoomWithMember[]>(`/meeting-rooms/${roomId}/members`),
    });
}

export function useAddMember(roomId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: AddMemberInput) =>
            api.post(`/meeting-rooms/${roomId}/members`, input),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: queryKeys.members(roomId),
            }),
    });
}

export function useUpdateMemberRole(roomId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ memberId, role }: { memberId: string; role: Role }) =>
            api.patch(`/meeting-rooms/${roomId}/members/${memberId}`, { role }),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: queryKeys.members(roomId),
            }),
    });
}

export function useRemoveMember(roomId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (memberId: string) =>
            api.delete(`/meeting-rooms/${roomId}/members/${memberId}`),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: queryKeys.members(roomId),
            }),
    });
}
