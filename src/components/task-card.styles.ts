import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 13,
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    shadowColor: "#0F172A",
    shadowOpacity: 0.045,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  checkbox: { width: 25, height: 25, borderRadius: 9, borderWidth: 2, alignItems: "center", justifyContent: "center", marginTop: 1 },
  content: { flex: 1, gap: 10 },
  titleRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  title: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: "700" },
  completed: { textDecorationLine: "line-through", opacity: 0.55 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 7 },
  category: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8 },
  categoryText: { fontSize: 11, fontWeight: "700" },
  priorityDot: { width: 7, height: 7, borderRadius: 4, marginLeft: 2 },
  meta: { fontSize: 12, fontWeight: "600" },
  dateRow: { flexDirection: "row", alignItems: "center", gap: 6 },
});
