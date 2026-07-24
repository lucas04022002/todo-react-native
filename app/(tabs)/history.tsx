import { FlatList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

import { EmptyState } from "@/components/empty-state";
import { TaskCard } from "@/components/task-card";
import { useAppColors } from "@/hooks/use-app-colors";
import { useTaskStore } from "@/store/task-store";
import { styles } from "@/styles/history-screen.styles";

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useAppColors();
  const tasks = useTaskStore((state) => state.tasks).filter((task) => task.completed).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: insets.top }]}> 
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskCard task={item} onPress={() => router.push(`/task/${item.id}`)} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>PROGRESSION</Text>
            <Text style={[styles.title, { color: colors.text }]}>Historique</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>{tasks.length} tâche{tasks.length > 1 ? "s" : ""} accomplie{tasks.length > 1 ? "s" : ""}</Text>
          </View>
        }
        ListEmptyComponent={<EmptyState title="Rien ici pour l’instant" subtitle="Les tâches terminées apparaîtront dans ton historique." />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
