"use client";

import * as React from "react";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@components/ui/calendar";
import { Button } from "@components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@components/ui/popover";
import { cn } from "@components/ui/utils";

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
  disabled?: boolean;
}

export type { DatePickerProps };

export function DatePicker({
  value,
  onChange,
  placeholder = "날짜 선택",
  className,
  buttonClassName,
  disabled = false,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  const formatDate = (date: Date | undefined): string => {
    if (!date) return "";
    return date
      .toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
      .replace(/\. /g, "-")
      .replace(".", "");
  };

  const handleSelect = (date: Date | undefined) => {
    onChange?.(date);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          className={cn(
            "h-6 w-40 justify-start text-left text-sm px-1 py-0.5 rounded-none",
            !value && "text-muted-foreground",
            buttonClassName
          )}
        >
          <CalendarIcon className="mr-1 h-4 w-4 text-[#1FC5A8]" />
          {value ? formatDate(value) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn("w-auto p-0", className)} align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={handleSelect}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}
