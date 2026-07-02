"use client";

import { toast } from "sonner";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { useDeleteRoom } from "@/lib/hooks/use-rooms";
import { ApiError } from "@/lib/api";

export function DeleteRoomDialog({
  roomId,
  roomName,
  trigger,
  onDeleted,
}: {
  roomId: string;
  roomName: string;
  trigger: React.ReactNode;
  onDeleted?: () => void;
}) {
  const deleteRoom = useDeleteRoom();

  return (
    <ConfirmDialog
      trigger={trigger}
      title={`Delete "${roomName}"?`}
      description="This permanently deletes the room, its bookings, and its members. This cannot be undone."
      onConfirm={() =>
        deleteRoom.mutate(roomId, {
          onSuccess: () => {
            toast.success("Room deleted");
            onDeleted?.();
          },
          onError: (error) =>
            toast.error(error instanceof ApiError ? error.message : "Delete failed"),
        })
      }
    />
  );
}
