"use client";

import { toast } from "sonner";
import { TableCell, TableRow } from "@/components/ui/table";
import { MemberRoleCell } from "@/components/members/member-role-cell";
import { RemoveMemberButton } from "@/components/members/remove-member-button";
import { useRemoveMember, useUpdateMemberRole } from "@/lib/hooks/use-members";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/lib/hooks/use-auth";
import type { MemberRoomWithMember, Role } from "@/types/api";

export function MemberRow({
  member,
  roomId,
  isOwner,
  isAdmin,
}: {
  member: MemberRoomWithMember;
  roomId: string;
  isOwner: boolean;
  isAdmin: boolean;
}) {
  const updateRole = useUpdateMemberRole(roomId);
  const removeMember = useRemoveMember(roomId);
  const isSelf = useAuth().user?.id === member.memberId;

  const handleRoleChange = (role: Role) =>
    updateRole.mutate(
      { memberId: member.memberId, role },
      {
        onSuccess: () => toast.success("Role updated"),
        onError: (error) =>
          toast.error(error instanceof ApiError ? error.message : "Update failed"),
      },
    );

  const handleRemove = () =>
    removeMember.mutate(member.memberId, {
      onSuccess: () => toast.success("Member removed"),
      onError: () => toast.error("Remove failed"),
    });

  return (
    <TableRow>
      <TableCell>{member.member.name}</TableCell>
      <TableCell className="text-muted-foreground">{member.member.email}</TableCell>
      <TableCell>
        <MemberRoleCell
          role={member.role}
          isOwner={isOwner}
          editable={isAdmin && !isSelf}
          onRoleChange={handleRoleChange}
        />
      </TableCell>
      {isAdmin && (
        <TableCell className="text-right">
          {!isOwner && !isSelf && (
            <RemoveMemberButton memberName={member.member.name} onRemove={handleRemove} />
          )}
        </TableCell>
      )}
    </TableRow>
  );
}
