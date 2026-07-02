"use client";

import { use } from "react";
import { RoomDetail } from "@/components/rooms/room-detail";

export default function RoomDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <RoomDetail roomId={id} />;
}
