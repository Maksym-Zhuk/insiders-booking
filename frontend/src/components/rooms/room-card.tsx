"use client";

import Link from "next/link";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RoomCardMenu } from "@/components/rooms/room-card-menu";
import { useAuth } from "@/lib/hooks/use-auth";
import type { MeetingRoom } from "@/types/api";

export function RoomCard({ room }: { room: MeetingRoom }) {
  const userId = useAuth().user?.id;
  const isOwner = room.ownerId === userId;

  return (
    <Card className="relative cursor-pointer transition-shadow hover:shadow-md">
      <Link href={`/rooms/${room.id}`} className="absolute inset-0 z-0" aria-label={room.name} />
      <CardHeader>
        <CardTitle className="truncate">{room.name}</CardTitle>
        <CardDescription className="line-clamp-2 min-h-10">
          {room.description || "No description"}
        </CardDescription>
        {isOwner && (
          <CardAction className="relative z-10">
            <RoomCardMenu room={room} />
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <Badge variant={isOwner ? "default" : "secondary"}>{isOwner ? "Owner" : "Member"}</Badge>
      </CardContent>
    </Card>
  );
}
