import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { User } from "@/types/api";
import type { LoginInput, RegisterInput } from "@/lib/validation/auth.schema";

export function useAuth() {
    const { data, isLoading } = useQuery({
        queryKey: queryKeys.me,
        queryFn: async () => {
            try {
                return await api.get<User>("/auth/me");
            } catch (err) {
                if (err instanceof ApiError && err.statusCode === 401)
                    return null;
                throw err;
            }
        },
        staleTime: Infinity,
        retry: false,
    });

    return { user: data ?? null, loading: isLoading };
}

export function useLogin() {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: LoginInput) =>
            api.post<{ user: User }>("/auth/login", input),
        onSuccess: ({ user }) => {
            queryClient.setQueryData(queryKeys.me, user);
            router.push("/rooms");
        },
    });
}

export function useRegister() {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: RegisterInput) =>
            api.post<{ user: User }>("/auth/register", input),
        onSuccess: ({ user }) => {
            queryClient.setQueryData(queryKeys.me, user);
            router.push("/rooms");
        },
    });
}

export function useLogout() {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => api.post("/auth/logout"),
        onSettled: () => {
            queryClient.clear();
            router.push("/login");
        },
    });
}
