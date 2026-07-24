import { useMemo, useState } from "react";
import { FlatList, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Plus, Search, Target } from "lucide-react-native";

import { EmptyState } from "@/components/empty-state";
import { TaskCard } from "@/components/task-card";
import { FILTERS } from "@/constants/tasks";
import { useAppColors } from "@/hooks/use-app-colors";
import { useTaskStore } from "@/store/task-store";
import { styles } from "@/styles/home-screen.styles";
import type { Task, TaskFilter } from "@/types/task";
import { isTaskOverdue, isTaskToday } from "@/utils/task-date";

function matchesFilter(task: Task, filter: TaskFilter) {
  if (filter === "today") return isTaskToday(task.dueDate);
  if (filter === "overdue") return !task.completed && isTaskOverdue(task.dueDate);
  if (filter === "active") return !task.completed;
  if (filter === "completed") return task.completed;
  return true;
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useAppColors();
  const tasks = useTaskStore((state) => state.tasks);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");

  const done = tasks.filter((task) => task.completed).length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fr");
    return tasks
      .filter((task) => matchesFilter(task, filter))
      .filter((task) => !normalized || `${task.title} ${task.category}`.toLocaleLowerCase("fr").includes(normalized))
      .sort((a, b) => Number(b.favorite) - Number(a.favorite) || Number(a.completed) - Number(b.completed) || (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"));
  }, [tasks, query, filter]);

  const header = (
    <>
      <View style={styles.titleRow}>
        <View>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>CLEAR DAY</Text>
          <Text style={[styles.heading, { color: colors.text }]}>Bonjour 👋</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>Une journée claire commence ici.</Text>
        </View>
        <View style={[styles.logo, { backgroundColor: colors.primary }]}><CheckMark /></View>
      </View>

      <View style={[styles.progressCard, { backgroundColor: colors.primary }]}> 
        <View style={styles.progressTop}>
          <View style={styles.progressIcon}><Target size={21} color="#FFFFFF" /></View>
          <Text style={styles.progressPercent}>{progress}%</Text>
        </View>
        <Text style={styles.progressTitle}>{tasks.length ? `${done} tâche${done > 1 ? "s" : ""} terminée${done > 1 ? "s" : ""}` : "Prêt à commencer ?"}</Text>
        <Text style={styles.progressSub}>{tasks.length ? `${tasks.length - done} encore à accomplir aujourd’hui` : "Ajoute ta première tâche de la journée"}</Text>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${progress}%` }]} /></View>
      </View>

      <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
        <Search size={19} color={colors.muted} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Rechercher une tâche…" placeholderTextColor={colors.muted} style={[styles.searchInput, { color: colors.text }]} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {FILTERS.map((item) => {
          const selected = filter === item.value;
          return (
            <Pressable key={item.value} onPress={() => setFilter(item.value)} style={[styles.filter, { backgroundColor: selected ? colors.primary : colors.surface, borderColor: selected ? colors.primary : colors.border }]}>
              <Text style={[styles.filterText, { color: selected ? "#FFFFFF" : colors.muted }]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.sectionTitleRow}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{filter === "all" ? "Mes tâches" : FILTERS.find((item) => item.value === filter)?.label}</Text>
        <Text style={[styles.count, { color: colors.muted }]}>{visible.length}</Text>
      </View>
    </>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: insets.top }]}> 
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskCard task={item} onPress={() => router.push(`/task/${item.id}`)} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={header}
        ListEmptyComponent={<EmptyState title={query || filter !== "all" ? "Aucun résultat" : "Ta journée est libre"} subtitle={query || filter !== "all" ? "Essaie une autre recherche ou un autre filtre." : "Ajoute une tâche et avance l’esprit léger."} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
      <Pressable accessibilityLabel="Ajouter une tâche" onPress={() => router.push("/task/new")} style={({ pressed }) => [styles.fab, { backgroundColor: colors.primary, bottom: insets.bottom + 20, opacity: pressed ? 0.86 : 1 }]}>
        <Plus size={27} color="#FFFFFF" strokeWidth={2.7} />
      </Pressable>
    </View>
  );
}

function CheckMark() {
  return <Text style={styles.logoText}>✓</Text>;
}
