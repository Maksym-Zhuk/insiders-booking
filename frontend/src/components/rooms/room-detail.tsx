"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { PageHeader } from "@/components/layout/page-header";
import { BookingsList } from "@/components/bookings/bookings-list";
import { MembersTable } from "@/components/members/members-table";
import { RoomSettings } from "@/components/rooms/room-settings";
import { useRoom } from "@/lib/hooks/use-room";
import { useAuth } from "@/lib/hooks/use-auth";

export function RoomDetail({ roomId }: { roomId: string }) {
  const { data: room, isLoading, isError } = useRoom(roomId);
  const userId = useAuth().user?.id;

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError || !room) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Room not found</EmptyTitle>
          <EmptyDescription>
            You may not have access to this room, or it no longer exists.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  const isOwner = room.ownerId === userId;
  const role = isOwner
    ? "ADMIN"
    : (room.memberRooms.find((m) => m.memberId === userId)?.role ?? null);
  const isAdmin = role === "ADMIN";

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/rooms"
        className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        All rooms
      </Link>

      <PageHeader
        title={room.name}
        description={room.description || "No description"}
        actions={
          <Badge variant={isOwner ? "default" : "secondary"}>
            {isOwner ? "Owner" : role === "ADMIN" ? "Admin" : "Member"}
          </Badge>
        }
      />

      <Tabs defaultValue="bookings">
        <TabsList
          variant="line"
          className="w-full justify-start gap-6 border-b border-foreground/10 pb-0 [&>*]:flex-none"
        >
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="bookings">
          <BookingsList roomId={room.id} isAdmin={isAdmin} />
        </TabsContent>
        <TabsContent value="members">
          <MembersTable roomId={room.id} ownerId={room.ownerId} isAdmin={isAdmin} />
        </TabsContent>
        <TabsContent value="settings">
          <RoomSettings room={room} isAdmin={isAdmin} isOwner={isOwner} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
