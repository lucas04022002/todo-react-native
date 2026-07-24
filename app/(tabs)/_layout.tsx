import { Tabs } from "expo-router";
import { CheckCircle2, History, Settings2 } from "lucide-react-native";

import { useAppColors } from "@/hooks/use-app-colors";
import { styles } from "@/styles/tabs-layout.styles";

export default function TabsLayout() {
  const { colors } = useAppColors();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: [styles.tabBar, { backgroundColor: colors.surface, borderTopColor: colors.border }],
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Ma journée", tabBarIcon: ({ color, size }) => <CheckCircle2 color={color} size={size} /> }} />
      <Tabs.Screen name="history" options={{ title: "Historique", tabBarIcon: ({ color, size }) => <History color={color} size={size} /> }} />
      <Tabs.Screen name="settings" options={{ title: "Réglages", tabBarIcon: ({ color, size }) => <Settings2 color={color} size={size} /> }} />
    </Tabs>
  );
}
