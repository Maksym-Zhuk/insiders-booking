import { Badge } from "@/components/ui/badge";
import { RoleSelect } from "@/components/members/role-select";
import type { Role } from "@/types/api";

export function MemberRoleCell({
  role,
  isOwner,
  editable,
  onRoleChange,
}: {
  role: Role;
  isOwner: boolean;
  editable: boolean;
  onRoleChange: (role: Role) => void;
}) {
  if (isOwner) {
    return <Badge>Owner</Badge>;
  }

  if (editable) {
    return (
      <RoleSelect
        size="sm"
        className="w-28"
        value={role}
        onValueChange={(next) => onRoleChange(next as Role)}
      />
    );
  }

  return <Badge variant="secondary">{role === "ADMIN" ? "Admin" : "Member"}</Badge>;
}
