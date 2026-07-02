import { TrashIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/confirm-dialog";

export function RemoveMemberButton({
  memberName,
  onRemove,
}: {
  memberName: string;
  onRemove: () => void;
}) {
  return (
    <ConfirmDialog
      trigger={
        <Button variant="ghost" size="icon-sm" aria-label="Remove member">
          <TrashIcon />
        </Button>
      }
      title={`Remove ${memberName}?`}
      description="They will lose access to this room."
      confirmLabel="Remove"
      onConfirm={onRemove}
    />
  );
}
