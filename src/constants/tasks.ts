import type { Category, Priority, TaskFilter } from "@/types/task";

export const CATEGORY_META: Record<Category, { label: string; color: string; soft: string; emoji: string }> = {
  work: { label: "Travail", color: "#2563EB", soft: "#DBEAFE", emoji: "💼" },
  personal: { label: "Personnel", color: "#7C3AED", soft: "#EDE9FE", emoji: "🏠" },
  study: { label: "Études", color: "#0891B2", soft: "#CFFAFE", emoji: "📚" },
  sport: { label: "Sport", color: "#16A34A", soft: "#DCFCE7", emoji: "🏃" },
  shopping: { label: "Shopping", color: "#DB2777", soft: "#FCE7F3", emoji: "🛍️" },
  other: { label: "Autres", color: "#64748B", soft: "#E2E8F0", emoji: "✨" },
};

export const PRIORITY_META: Record<Priority, { label: string; color: string }> = {
  high: { label: "Haute", color: "#EF4444" },
  medium: { label: "Moyenne", color: "#F59E0B" },
  low: { label: "Faible", color: "#22C55E" },
};

export const FILTERS: { value: TaskFilter; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "today", label: "Aujourd’hui" },
  { value: "overdue", label: "En retard" },
  { value: "active", label: "À faire" },
  { value: "completed", label: "Terminées" },
];
