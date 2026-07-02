import { ChevronDownIcon, UsersIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/types/api";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function BookingParticipants({ participants }: { participants: User[] }) {
  return (
    <details open className="group rounded-lg border">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 text-sm font-medium select-none">
        <UsersIcon className="size-4 text-muted-foreground" />
        Participants
        <Badge variant="secondary">{participants.length}</Badge>
        <ChevronDownIcon className="ml-auto size-4 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t px-3 py-2">
        {participants.length === 0 ? (
          <p className="py-1 text-sm text-muted-foreground">No one has joined yet.</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {participants.map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-1">
                <Avatar size="sm">
                  <AvatarFallback>{initials(p.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="truncate text-sm">{p.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{p.email}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}
