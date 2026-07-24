import { Alert, Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { CheckCircle2, Circle, Star, Trash2 } from "lucide-react-native";

import { TaskForm } from "@/components/task-form";
import { CATEGORY_META, PRIORITY_META } from "@/constants/tasks";
import { useAppColors } from "@/hooks/use-app-colors";
import { useTaskStore } from "@/store/task-store";
import { styles } from "@/styles/task-detail-screen.styles";
import type { TaskDraft } from "@/types/task";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppColors();
  const task = useTaskStore((state) => state.tasks.find((item) => item.id === id));
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const toggleCompleted = useTaskStore((state) => state.toggleCompleted);
  const toggleFavorite = useTaskStore((state) => state.toggleFavorite);

  if (!task) {
    return (
      <View style={[styles.missing, { backgroundColor: colors.background }]}> 
        <Text style={[styles.missingTitle, { color: colors.text }]}>Tâche introuvable</Text>
        <Pressable onPress={() => router.back()}><Text style={[styles.backLink, { color: colors.primary }]}>Revenir en arrière</Text></Pressable>
      </View>
    );
  }

  const category = CATEGORY_META[task.category];
  const priority = PRIORITY_META[task.priority];
  const initial: TaskDraft = { title: task.title, description: task.description, category: task.category, priority: task.priority, dueDate: task.dueDate };

  const confirmDelete = () => Alert.alert("Supprimer cette tâche ?", "Cette action est définitive.", [
    { text: "Annuler", style: "cancel" },
    { text: "Supprimer", style: "destructive", onPress: () => { deleteTask(task.id); router.back(); } },
  ]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}> 
      <View style={[styles.summary, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
        <View style={[styles.category, { backgroundColor: category.soft }]}><Text style={[styles.categoryText, { color: category.color }]}>{category.emoji} {category.label}</Text></View>
        <View style={styles.summaryActions}>
          <Pressable accessibilityLabel="Basculer le favori" onPress={() => toggleFavorite(task.id)} style={[styles.iconButton, { backgroundColor: colors.surfaceAlt }]}><Star size={20} color={task.favorite ? "#F59E0B" : colors.muted} fill={task.favorite ? "#F59E0B" : "transparent"} /></Pressable>
          <Pressable accessibilityLabel="Supprimer la tâche" onPress={confirmDelete} style={[styles.iconButton, { backgroundColor: `${colors.danger}14` }]}><Trash2 size={20} color={colors.danger} /></Pressable>
        </View>
        <View style={styles.statusLine}><View style={[styles.dot, { backgroundColor: priority.color }]} /><Text style={[styles.statusText, { color: colors.muted }]}>Priorité {priority.label.toLowerCase()}</Text></View>
        <Pressable onPress={() => toggleCompleted(task.id)} style={[styles.complete, { backgroundColor: task.completed ? colors.surfaceAlt : colors.primary }]}> 
          {task.completed ? <Circle size={20} color={colors.text} /> : <CheckCircle2 size={20} color="#FFFFFF" />}
          <Text style={[styles.completeText, { color: task.completed ? colors.text : "#FFFFFF" }]}>{task.completed ? "Restaurer la tâche" : "Marquer comme terminée"}</Text>
        </Pressable>
      </View>
      <TaskForm initial={initial} submitLabel="Enregistrer les modifications" onSubmit={(draft) => { updateTask(task.id, draft); router.back(); }} />
    </View>
  );
}
