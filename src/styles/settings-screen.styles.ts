import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingBottom: 120 },
  eyebrow: { fontSize: 11, letterSpacing: 2.2, fontWeight: "900", marginBottom: 6 },
  title: { fontSize: 30, fontWeight: "900", letterSpacing: -0.8 },
  sectionLabel: { fontSize: 11, letterSpacing: 1.5, fontWeight: "800", marginTop: 30, marginBottom: 9 },
  card: { borderRadius: 20, borderWidth: 1, padding: 10 },
  themeRow: { flexDirection: "row", gap: 8 },
  themeOption: { flex: 1, height: 72, borderRadius: 14, alignItems: "center", justifyContent: "center", gap: 6 },
  themeText: { fontSize: 12, fontWeight: "800" },
  settingRow: { minHeight: 64, flexDirection: "row", alignItems: "center", gap: 12 },
  settingIcon: { width: 43, height: 43, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  settingCopy: { flex: 1 },
  settingTitle: { fontSize: 15, fontWeight: "800" },
  settingSubtitle: { fontSize: 12, marginTop: 3 },
  brand: { marginTop: 34, borderRadius: 22, padding: 20, flexDirection: "row", alignItems: "center", gap: 14 },
  brandLogo: { color: "#FFFFFF", fontWeight: "900", fontSize: 31 },
  brandTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "900" },
  brandSub: { color: "rgba(255,255,255,.72)", fontSize: 12, marginTop: 2 },
});
