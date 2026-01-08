import { fr } from "date-fns/locale";
import {
  format,
  addDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWeekend,
  isBefore,
  startOfDay,
} from "date-fns";

export { format, addDays, isSameDay, isBefore };

// Format date in French
export function formatDateFr(date: Date, formatStr: string = "d MMMM yyyy"): string {
  return format(date, formatStr, { locale: fr });
}

// Get calendar days for a month (including padding days from prev/next months)
export function getCalendarDays(date: Date): Date[] {
  const start = startOfMonth(date);
  const end = endOfMonth(date);

  // Get the day of week for the first day (0 = Sunday, 1 = Monday, etc.)
  const startDay = start.getDay();
  // Adjust for Monday start (0 = Monday, 6 = Sunday)
  const paddingDays = startDay === 0 ? 6 : startDay - 1;

  const calendarStart = addDays(start, -paddingDays);
  const calendarEnd = addDays(end, (7 - end.getDay()) % 7 || 7);

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
}

// Check if date is in the current month
export function isCurrentMonth(date: Date, currentMonth: Date): boolean {
  return isSameMonth(date, currentMonth);
}

// Check if date is available for booking (weekday, not in the past)
export function isDateAvailable(date: Date): boolean {
  const today = startOfDay(new Date());
  return !isWeekend(date) && !isBefore(date, today);
}

// Generate available time slots
export function getTimeSlots(): string[] {
  return ["09:00", "10:30", "14:00", "15:30", "17:00"];
}

// Merge class names
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
