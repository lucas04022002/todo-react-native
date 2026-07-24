import { format, isBefore, isSameDay, parseISO, startOfDay } from "date-fns";
import { fr } from "date-fns/locale";

export const isTaskToday = (dueDate?: string) => Boolean(dueDate && isSameDay(parseISO(dueDate), new Date()));
export const isTaskOverdue = (dueDate?: string) =>
  Boolean(dueDate && isBefore(parseISO(dueDate), startOfDay(new Date())));

export function formatDueDate(dueDate?: string) {
  if (!dueDate) return "Sans échéance";
  const date = parseISO(dueDate);
  if (isSameDay(date, new Date())) return `Aujourd’hui · ${format(date, "HH:mm")}`;
  return format(date, "d MMM · HH:mm", { locale: fr });
}
