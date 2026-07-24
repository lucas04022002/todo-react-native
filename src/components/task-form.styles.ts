import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { padding: 20, paddingBottom: 44 },
  label: { fontSize: 14, fontWeight: "800", marginTop: 22, marginBottom: 9 },
  input: { minHeight: 52, borderRadius: 15, borderWidth: 1, paddingHorizontal: 15, fontSize: 15 },
  textarea: { height: 108, paddingTop: 15, textAlignVertical: "top" },
  error: { fontSize: 12, marginTop: 5, fontWeight: "600" },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  choice: { minWidth: "47%", flexGrow: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderWidth: 1, borderRadius: 13, paddingVertical: 12, paddingHorizontal: 12 },
  choiceText: { fontSize: 13, fontWeight: "700" },
  priorityRow: { flexDirection: "row", gap: 8 },
  priority: { flex: 1, minHeight: 46, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, borderWidth: 1, borderRadius: 13 },
  priorityText: { fontSize: 12, fontWeight: "800" },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dateTitleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 22, marginBottom: 9 },
  optional: { fontSize: 12, fontWeight: "600" },
  dateRow: { flexDirection: "row", gap: 10 },
  dateField: { flex: 1 },
  timeField: { width: 100 },
  submit: { marginTop: 30, height: 56, borderRadius: 17, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 9 },
  submitText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
});
