"use client";

import { motion } from "framer-motion";
import { getTimeSlots, cn } from "@/lib/utils";

interface TimeSlotsProps {
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  disabled?: boolean;
}

export function TimeSlots({ selectedTime, onTimeSelect, disabled }: TimeSlotsProps) {
  const timeSlots = getTimeSlots();

  return (
    <div className={cn("w-full", disabled && "opacity-50 pointer-events-none")}>
      <p className="text-sm text-[var(--muted-foreground)] mb-4 font-[family-name:var(--font-inter)]">
        Horaires disponibles
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {timeSlots.map((time) => {
          const isSelected = selectedTime === time;

          return (
            <motion.button
              key={time}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onTimeSelect(time)}
              className={cn(
                "py-3 px-4 border text-sm font-[family-name:var(--font-inter)] transition-all duration-200",
                isSelected
                  ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                  : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent-dark)]"
              )}
            >
              {time}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
