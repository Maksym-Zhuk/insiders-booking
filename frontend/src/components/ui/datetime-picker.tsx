"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// value/onChange use the "yyyy-MM-dd'T'HH:mm" shape (datetime-local format)
export function DateTimePicker({
  id,
  value,
  onChange,
  "aria-invalid": ariaInvalid,
}: {
  id?: string
  value?: string
  onChange: (value: string) => void
  "aria-invalid"?: boolean
}) {
  const parsed = value ? new Date(value) : undefined
  const date = parsed && !isNaN(parsed.getTime()) ? parsed : undefined
  const time = date ? format(date, "HH:mm") : "00:00"

  function commit(nextDate: Date | undefined, nextTime: string) {
    if (!nextDate) return
    const [hours, minutes] = nextTime.split(":").map(Number)
    if (isNaN(hours) || isNaN(minutes)) return
    const merged = new Date(nextDate)
    merged.setHours(hours, minutes, 0, 0)
    onChange(format(merged, "yyyy-MM-dd'T'HH:mm"))
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          aria-invalid={ariaInvalid}
          className={cn(
            "w-full justify-start font-normal",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="size-4" />
          {date ? format(date, "PPP 'at' HH:mm") : "Pick a date and time"}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar mode="single" selected={date} onSelect={(d) => commit(d, time)} autoFocus />
        <div className="border-t p-3">
          <Input
            type="time"
            value={time}
            onChange={(e) => commit(date ?? new Date(), e.target.value)}
          />
        </div>
      </PopoverContent>
    </Popover>
  )
}
