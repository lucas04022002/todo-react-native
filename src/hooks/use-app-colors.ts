import { useColorScheme } from "react-native";

import { dark, light } from "@/constants/theme";
import { usePreferencesStore } from "@/store/preferences-store";

export function useAppColors() {
  const system = useColorScheme();
  const preference = usePreferencesStore((state) => state.theme);
  const isDark = preference === "dark" || (preference === "system" && system === "dark");
  return { colors: isDark ? dark : light, isDark };
}
