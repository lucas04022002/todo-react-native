import { Text, View } from "react-native";
import { Sparkles } from "lucide-react-native";

import { useAppColors } from "@/hooks/use-app-colors";

import { styles } from "./empty-state.styles";

export function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  const { colors } = useAppColors();
  return (
    <View style={styles.container}>
      <View style={[styles.icon, { backgroundColor: colors.surfaceAlt }]}>
        <Sparkles size={28} color={colors.primary} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>{subtitle}</Text>
    </View>
  );
}
