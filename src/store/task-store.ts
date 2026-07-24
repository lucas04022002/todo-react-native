import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Task, TaskDraft } from "@/types/task";

type TaskState = {
  tasks: Task[];
  hydrated: boolean;
  addTask: (draft: TaskDraft) => string;
  updateTask: (id: string, draft: TaskDraft) => void;
  deleteTask: (id: string) => void;
  toggleCompleted: (id: string) => void;
  toggleFavorite: (id: string) => void;
  setHydrated: (value: boolean) => void;
};

const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      hydrated: false,
      addTask: (draft) => {
        const id = makeId();
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              ...draft,
              id,
              title: draft.title.trim(),
              description: draft.description?.trim() || undefined,
              completed: false,
              favorite: false,
              createdAt: new Date().toISOString(),
            },
          ],
        }));
        return id;
      },
      updateTask: (id, draft) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...draft, title: draft.title.trim(), description: draft.description?.trim() || undefined }
              : task,
          ),
        })),
      deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
      toggleCompleted: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
        })),
      toggleFavorite: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, favorite: !task.favorite } : task)),
        })),
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "clearday-tasks",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ tasks }) => ({ tasks }),
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    },
  ),
);
