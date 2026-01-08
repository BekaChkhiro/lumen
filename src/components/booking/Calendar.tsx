"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  format,
  addDays,
  isSameDay,
  getCalendarDays,
  isCurrentMonth,
  isDateAvailable,
  formatDateFr,
} from "@/lib/utils";
import { addMonths, subMonths } from "date-fns";

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

export function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const calendarDays = getCalendarDays(currentMonth);

  const goToPreviousMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  return (
    <div className="w-full">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goToPreviousMonth}
          className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          aria-label="Mois précédent"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <h3 className="text-lg capitalize">
          {formatDateFr(currentMonth, "MMMM yyyy")}
        </h3>

        <button
          onClick={goToNextMonth}
          className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          aria-label="Mois suivant"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-xs text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date, index) => {
          const isSelected = selectedDate && isSameDay(date, selectedDate);
          const isAvailable = isDateAvailable(date);
          const isInCurrentMonth = isCurrentMonth(date, currentMonth);

          return (
            <motion.button
              key={index}
              whileHover={isAvailable && isInCurrentMonth ? { scale: 1.1 } : {}}
              whileTap={isAvailable && isInCurrentMonth ? { scale: 0.95 } : {}}
              onClick={() => {
                if (isAvailable && isInCurrentMonth) {
                  onDateSelect(date);
                }
              }}
              disabled={!isAvailable || !isInCurrentMonth}
              className={`
                aspect-square flex items-center justify-center text-sm font-[family-name:var(--font-inter)]
                transition-all duration-200
                ${
                  !isInCurrentMonth
                    ? "text-[var(--border)] cursor-default"
                    : !isAvailable
                    ? "text-[var(--muted-foreground)]/40 cursor-not-allowed line-through"
                    : isSelected
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "text-[var(--foreground)] hover:bg-[var(--muted)]"
                }
              `}
            >
              {format(date, "d")}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center gap-6 text-xs text-[var(--muted-foreground)] font-[family-name:var(--font-inter)]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[var(--foreground)]"></div>
          <span>Sélectionné</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border border-[var(--border)]"></div>
          <span>Disponible</span>
        </div>
      </div>
    </div>
  );
}
