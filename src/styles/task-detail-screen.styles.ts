import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  summary: { marginHorizontal: 20, marginTop: 8, padding: 15, borderRadius: 20, borderWidth: 1 },
  category: { alignSelf: "flex-start", paddingHorizontal: 9, paddingVertical: 5, borderRadius: 9 },
  categoryText: { fontSize: 12, fontWeight: "800" },
  summaryActions: { position: "absolute", right: 13, top: 12, flexDirection: "row", gap: 8 },
  iconButton: { width: 38, height: 38, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  statusLine: { flexDirection: "row", gap: 7, alignItems: "center", marginTop: 13 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 12, fontWeight: "700" },
  complete: { marginTop: 15, height: 46, borderRadius: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  completeText: { fontWeight: "800", fontSize: 14 },
  missing: { flex: 1, alignItems: "center", justifyContent: "center", gap: 15 },
  missingTitle: { fontSize: 22, fontWeight: "900" },
  backLink: { fontWeight: "800" },
});
