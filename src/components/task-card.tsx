import { Pressable, Text, View } from "react-native";
import { Check, Clock3, Star } from "lucide-react-native";

import { CATEGORY_META, PRIORITY_META } from "@/constants/tasks";
import { useAppColors } from "@/hooks/use-app-colors";
import { useTaskStore } from "@/store/task-store";
import type { Task } from "@/types/task";
import { formatDueDate, isTaskOverdue } from "@/utils/task-date";

import { styles } from "./task-card.styles";

type Props = { task: Task; onPress: () => void };

export function TaskCard({ task, onPress }: Props) {
  const { colors } = useAppColors();
  const toggleCompleted = useTaskStore((state) => state.toggleCompleted);
  const toggleFavorite = useTaskStore((state) => state.toggleFavorite);
  const category = CATEGORY_META[task.category];
  const priority = PRIORITY_META[task.priority];
  const overdue = !task.completed && isTaskOverdue(task.dueDate);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Ouvrir la tâche ${task.title}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.82 : 1 },
      ]}
    >
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        onPress={(event) => {
          event.stopPropagation();
          toggleCompleted(task.id);
        }}
        style={[
          styles.checkbox,
          { borderColor: task.completed ? colors.success : colors.border },
          task.completed && { backgroundColor: colors.success },
        ]}
      >
        {task.completed ? <Check size={16} color="#FFFFFF" strokeWidth={3} /> : null}
      </Pressable>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text
            numberOfLines={1}
            style={[styles.title, { color: colors.text }, task.completed && styles.completed]}
          >
            {task.title}
          </Text>
          <Pressable
            accessibilityLabel={task.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
            hitSlop={12}
            onPress={(event) => {
              event.stopPropagation();
              toggleFavorite(task.id);
            }}
          >
            <Star
              size={19}
              color={task.favorite ? "#F59E0B" : colors.muted}
              fill={task.favorite ? "#F59E0B" : "transparent"}
            />
          </Pressable>
        </View>

        <View style={styles.metaRow}>
          <View style={[styles.category, { backgroundColor: category.soft }]}>
            <Text style={[styles.categoryText, { color: category.color }]}>{category.emoji} {category.label}</Text>
          </View>
          <View style={[styles.priorityDot, { backgroundColor: priority.color }]} />
          <Text style={[styles.meta, { color: colors.muted }]}>{priority.label}</Text>
        </View>

        <View style={styles.dateRow}>
          <Clock3 size={14} color={overdue ? colors.danger : colors.muted} />
          <Text style={[styles.meta, { color: overdue ? colors.danger : colors.muted }]}>
            {overdue ? "En retard · " : ""}{formatDueDate(task.dueDate)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
