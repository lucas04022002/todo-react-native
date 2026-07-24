import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ThemePreference = "system" | "light" | "dark";

type PreferencesState = {
  theme: ThemePreference;
  notifications: boolean;
  setTheme: (theme: ThemePreference) => void;
  setNotifications: (enabled: boolean) => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      theme: "system",
      notifications: true,
      setTheme: (theme) => set({ theme }),
      setNotifications: (notifications) => set({ notifications }),
    }),
    { name: "clearday-preferences", storage: createJSONStorage(() => AsyncStorage) },
  ),
);
