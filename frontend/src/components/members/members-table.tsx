"use client";

import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { AddMemberDialog } from "@/components/members/add-member-dialog";
import { MemberRow } from "@/components/members/member-row";
import { useMembers } from "@/lib/hooks/use-members";

export function MembersTable({
  roomId,
  ownerId,
  isAdmin,
}: {
  roomId: string;
  ownerId: string;
  isAdmin: boolean;
}) {
  const { data: members, isLoading } = useMembers(roomId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {isAdmin && (
        <div className="flex justify-end">
          <AddMemberDialog roomId={roomId} />
        </div>
      )}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            {isAdmin && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {members?.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              roomId={roomId}
              isOwner={member.memberId === ownerId}
              isAdmin={isAdmin}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
