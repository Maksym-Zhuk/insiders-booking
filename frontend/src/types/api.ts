export type Role = "ADMIN" | "MEMBER";

export type User = {
    id: string;
    name: string;
    email: string;
};

export type MeetingRoom = {
    id: string;
    name: string;
    description: string | null;
    ownerId: string;
    createdAt: string;
    updatedAt: string;
};

export type MemberRoom = {
    id: string;
    memberId: string;
    roomId: string;
    role: Role;
    createdAt: string;
    updatedAt: string;
};

export type MemberRoomWithMember = MemberRoom & {
    member: User;
};

export type Booking = {
    id: string;
    userId: string;
    meetingRoomId: string;
    startTime: string;
    endTime: string;
    description: string | null;
    participants: User[];
    createdAt: string;
    updatedAt: string;
};

export type MeetingRoomDetail = MeetingRoom & {
    memberRooms: MemberRoom[];
    bookings: Booking[];
};

export type ApiErrorBody = {
    statusCode: number;
    message: string | string[];
    error?: string;
};
