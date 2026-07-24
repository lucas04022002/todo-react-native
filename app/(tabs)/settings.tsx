import { Pressable, ScrollView, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, ChevronRight, Info, Moon, Smartphone, Sun } from "lucide-react-native";

import { useAppColors } from "@/hooks/use-app-colors";
import { ThemePreference, usePreferencesStore } from "@/store/preferences-store";
import { styles } from "@/styles/settings-screen.styles";

const themes: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Clair", icon: Sun },
  { value: "dark", label: "Sombre", icon: Moon },
  { value: "system", label: "Système", icon: Smartphone },
];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useAppColors();
  const theme = usePreferencesStore((state) => state.theme);
  const notifications = usePreferencesStore((state) => state.notifications);
  const setTheme = usePreferencesStore((state) => state.setTheme);
  const setNotifications = usePreferencesStore((state) => state.setNotifications);

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={[styles.screen, { paddingTop: insets.top + 20 }]}>
      <Text style={[styles.eyebrow, { color: colors.primary }]}>PERSONNALISATION</Text>
      <Text style={[styles.title, { color: colors.text }]}>Réglages</Text>

      <Text style={[styles.sectionLabel, { color: colors.muted }]}>APPARENCE</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
        <View style={styles.themeRow}>
          {themes.map((item) => {
            const Icon = item.icon;
            const selected = theme === item.value;
            return (
              <Pressable key={item.value} onPress={() => setTheme(item.value)} style={[styles.themeOption, { backgroundColor: selected ? colors.primary : colors.surfaceAlt }]}>
                <Icon size={19} color={selected ? "#FFFFFF" : colors.muted} />
                <Text style={[styles.themeText, { color: selected ? "#FFFFFF" : colors.text }]}>{item.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.muted }]}>PRÉFÉRENCES</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
        <View style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: colors.surfaceAlt }]}><Bell size={20} color={colors.primary} /></View>
          <View style={styles.settingCopy}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>Notifications</Text>
            <Text style={[styles.settingSubtitle, { color: colors.muted }]}>Rappels avant l’échéance</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: colors.border, true: colors.primary }} />
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.muted }]}>À PROPOS</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
        <View style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: colors.surfaceAlt }]}><Info size={20} color={colors.primary} /></View>
          <View style={styles.settingCopy}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>ClearDay</Text>
            <Text style={[styles.settingSubtitle, { color: colors.muted }]}>Version 1.0.0 · MVP Hackathon</Text>
          </View>
          <ChevronRight size={19} color={colors.muted} />
        </View>
      </View>

      <View style={[styles.brand, { backgroundColor: colors.primary }]}> 
        <Text style={styles.brandLogo}>✓</Text>
        <View>
          <Text style={styles.brandTitle}>ClearDay</Text>
          <Text style={styles.brandSub}>Simple. Rapide. Productif.</Text>
        </View>
      </View>
    </ScrollView>
  );
}
