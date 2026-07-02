"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function RoleSelect({
  value,
  onValueChange,
  id,
  size,
  className,
}: {
  value: string;
  onValueChange: (value: string) => void;
  id?: string;
  size?: React.ComponentProps<typeof SelectTrigger>["size"];
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger id={id} size={size} className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="MEMBER">Member</SelectItem>
          <SelectItem value="ADMIN">Admin</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
