import { router } from "expo-router";

import { TaskForm } from "@/components/task-form";
import { useTaskStore } from "@/store/task-store";

export default function NewTaskScreen() {
  const addTask = useTaskStore((state) => state.addTask);
  return <TaskForm submitLabel="Créer la tâche" onSubmit={(draft) => { addTask(draft); router.back(); }} />;
}
