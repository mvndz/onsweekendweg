"use client";

import * as React from "react";
import { DayPicker, type DayPickerProps } from "react-day-picker";
import { nl } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalendarProps = DayPickerProps;

function Calendar({ classNames, ...props }: CalendarProps) {
  return (
    <DayPicker
      locale={nl}
      weekStartsOn={1}
      labels={{
        labelPrevious: () => "Vorige maand",
        labelNext: () => "Volgende maand",
      }}
      classNames={{
        root: "w-fit select-none",
        months: "relative flex flex-col",
        month: "w-full",
        month_caption:
          "flex h-11 items-center justify-center font-serif text-lg capitalize text-ink",
        caption_label: "px-2",
        nav: "absolute inset-x-0 top-0 flex h-11 items-center justify-between",
        button_previous:
          "flex size-9 items-center justify-center rounded-full text-mauve transition-colors hover:bg-blush disabled:opacity-30",
        button_next:
          "flex size-9 items-center justify-center rounded-full text-mauve transition-colors hover:bg-blush disabled:opacity-30",
        month_grid: "mt-4 w-full border-collapse",
        weekdays: "flex",
        weekday:
          "w-11 pb-2 text-center text-xs font-medium uppercase tracking-wider text-ink/40",
        week: "flex",
        day: "p-0.5 text-center",
        day_button:
          "flex size-10 items-center justify-center rounded-full text-sm text-ink transition-all duration-200 hover:bg-blush hover:text-mauve",
        selected:
          "[&>button]:bg-gradient-to-br [&>button]:from-mauve [&>button]:to-rose [&>button]:font-semibold [&>button]:text-white [&>button]:shadow-glow [&>button]:hover:text-white",
        today: "[&>button]:font-bold [&>button]:text-gold",
        outside: "[&>button]:text-ink/25",
        disabled:
          "[&>button]:pointer-events-none [&>button]:text-ink/20 [&>button]:line-through",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className }) =>
          orientation === "left" ? (
            <ChevronLeft className={cn("size-5", className)} aria-hidden />
          ) : (
            <ChevronRight className={cn("size-5", className)} aria-hidden />
          ),
      }}
      {...props}
    />
  );
}

export { Calendar };
