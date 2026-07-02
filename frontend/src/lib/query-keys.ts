export const queryKeys = {
    me: ["auth", "me"] as const,
    rooms: ["rooms"] as const,
    room: (id: string) => ["room", id] as const,
    members: (roomId: string) => ["members", roomId] as const,
    bookings: (roomId: string) => ["bookings", roomId] as const,
};
