import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { CalendarDays, Check } from "lucide-react-native";
import { z } from "zod";

import { CATEGORY_META, PRIORITY_META } from "@/constants/tasks";
import { useAppColors } from "@/hooks/use-app-colors";
import type { Category, Priority, TaskDraft } from "@/types/task";

import { styles } from "./task-form.styles";

const schema = z.object({
  title: z.string().trim().min(1, "Donne un titre à ta tâche").max(80, "80 caractères maximum"),
  description: z.string().max(400, "400 caractères maximum").optional(),
  priority: z.enum(["low", "medium", "high"]),
  category: z.enum(["work", "personal", "study", "sport", "shopping", "other"]),
  date: z.string().refine((value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value), "Format attendu : AAAA-MM-JJ"),
  time: z.string().refine((value) => !value || /^([01]\d|2[0-3]):[0-5]\d$/.test(value), "Format attendu : HH:MM"),
});

type FormValues = z.infer<typeof schema>;

function initialValues(initial?: TaskDraft): FormValues {
  const due = initial?.dueDate ? new Date(initial.dueDate) : undefined;
  return {
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    priority: initial?.priority ?? "medium",
    category: initial?.category ?? "work",
    date: due ? due.toISOString().slice(0, 10) : "",
    time: due ? `${String(due.getHours()).padStart(2, "0")}:${String(due.getMinutes()).padStart(2, "0")}` : "",
  };
}

export function TaskForm({ initial, submitLabel, onSubmit }: { initial?: TaskDraft; submitLabel: string; onSubmit: (draft: TaskDraft) => void }) {
  const { colors } = useAppColors();
  const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: initialValues(initial),
  });

  const submit = handleSubmit((values) => {
    let dueDate: string | undefined;
    if (values.date) {
      dueDate = new Date(`${values.date}T${values.time || "18:00"}:00`).toISOString();
    }
    onSubmit({
      title: values.title,
      description: values.description,
      priority: values.priority,
      category: values.category,
      dueDate,
    });
  });

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <Text style={[styles.label, { color: colors.text }]}>Titre</Text>
      <Controller
        control={control}
        name="title"
        render={({ field: { value, onChange, onBlur } }) => (
          <TextInput
            autoFocus={!initial}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Ex. Finaliser la présentation"
            placeholderTextColor={colors.muted}
            style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: errors.title ? colors.danger : colors.border }]}
          />
        )}
      />
      {errors.title ? <Text style={[styles.error, { color: colors.danger }]}>{errors.title.message}</Text> : null}

      <Text style={[styles.label, { color: colors.text }]}>Description <Text style={{ color: colors.muted }}>(facultatif)</Text></Text>
      <Controller
        control={control}
        name="description"
        render={({ field: { value, onChange, onBlur } }) => (
          <TextInput
            multiline
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Ajoute quelques détails…"
            placeholderTextColor={colors.muted}
            style={[styles.input, styles.textarea, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
          />
        )}
      />

      <Text style={[styles.label, { color: colors.text }]}>Catégorie</Text>
      <Controller
        control={control}
        name="category"
        render={({ field: { value, onChange } }) => (
          <View style={styles.wrap}>
            {(Object.keys(CATEGORY_META) as Category[]).map((key) => {
              const item = CATEGORY_META[key];
              const selected = value === key;
              return (
                <Pressable key={key} onPress={() => onChange(key)} style={[styles.choice, { borderColor: selected ? item.color : colors.border, backgroundColor: selected ? item.soft : colors.surface }]}>
                  <Text style={[styles.choiceText, { color: selected ? item.color : colors.text }]}>{item.emoji} {item.label}</Text>
                  {selected ? <Check size={15} color={item.color} /> : null}
                </Pressable>
              );
            })}
          </View>
        )}
      />

      <Text style={[styles.label, { color: colors.text }]}>Priorité</Text>
      <Controller
        control={control}
        name="priority"
        render={({ field: { value, onChange } }) => (
          <View style={styles.priorityRow}>
            {(Object.keys(PRIORITY_META) as Priority[]).map((key) => {
              const item = PRIORITY_META[key];
              const selected = value === key;
              return (
                <Pressable key={key} onPress={() => onChange(key)} style={[styles.priority, { borderColor: selected ? item.color : colors.border, backgroundColor: selected ? `${item.color}18` : colors.surface }]}>
                  <View style={[styles.dot, { backgroundColor: item.color }]} />
                  <Text style={[styles.priorityText, { color: selected ? item.color : colors.text }]}>{item.label}</Text>
                </Pressable>
              );
            })}
          </View>
        )}
      />

      <View style={styles.dateTitleRow}>
        <Text style={[styles.label, { color: colors.text, marginTop: 0 }]}>Échéance</Text>
        <Text style={[styles.optional, { color: colors.muted }]}>Facultatif</Text>
      </View>
      <View style={styles.dateRow}>
        <Controller
          control={control}
          name="date"
          render={({ field: { value, onChange, onBlur } }) => (
            <View style={styles.dateField}>
              <TextInput value={value} onChangeText={onChange} onBlur={onBlur} placeholder="2026-08-01" placeholderTextColor={colors.muted} keyboardType="numbers-and-punctuation" style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: errors.date ? colors.danger : colors.border }]} />
              {errors.date ? <Text style={[styles.error, { color: colors.danger }]}>{errors.date.message}</Text> : null}
            </View>
          )}
        />
        <Controller
          control={control}
          name="time"
          render={({ field: { value, onChange, onBlur } }) => (
            <View style={styles.timeField}>
              <TextInput value={value} onChangeText={onChange} onBlur={onBlur} placeholder="18:00" placeholderTextColor={colors.muted} keyboardType="numbers-and-punctuation" style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: errors.time ? colors.danger : colors.border }]} />
              {errors.time ? <Text style={[styles.error, { color: colors.danger }]}>{errors.time.message}</Text> : null}
            </View>
          )}
        />
      </View>

      <Pressable onPress={submit} style={({ pressed }) => [styles.submit, { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 }]}>
        <CalendarDays size={20} color="#FFFFFF" />
        <Text style={styles.submitText}>{submitLabel}</Text>
      </Pressable>
    </ScrollView>
  );
}
