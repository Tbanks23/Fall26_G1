import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Switch, Text, TextInput, View } from "react-native";
import { useTracker } from "../tracker/store";
import { Fields, Task, validate } from "../tracker/tasks";
import { Action, blue, ink, Page, s } from "../tracker/ui";

function home() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}
export default function AssignmentScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { ready, tasks, warning } = useTracker();
  if (!ready)
    return (
      <Page>
        <Text style={s.body}>{warning || "Opening tracker…"}</Text>
      </Page>
    );
  const task = tasks.find((item) => item.id === id);
  if (id && !task)
    return (
      <Page>
        <Text style={s.heading}>Assignment unavailable</Text>
        <Action label="Back to dashboard" onPress={home} />
      </Page>
    );
  return <Editor key={task?.id ?? "new"} task={task} />;
}
function Editor({ task }: { task?: Task }) {
  const { save, warning } = useTracker();
  const [fields, setFields] = useState<Fields>({
    title: task?.title ?? "",
    course: task?.course ?? "",
    due: task?.due ?? "",
  });
  const [notes, setNotes] = useState(task?.notes ?? "");
  const [done, setDone] = useState(task?.done ?? false);
  const [attempted, setAttempted] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const errors = validate(fields);
  async function submit(remove = false) {
    if (busy) return;
    setAttempted(true);
    if (!remove && Object.values(errors).some(Boolean)) return;
    setBusy(true);
    const entry: Task = {
      id:
        task?.id ??
        Date.now().toString(36) + "-" + Math.random().toString(36).slice(2),
      title: fields.title.trim(),
      course: fields.course.trim(),
      due: fields.due,
      done,
      notes: notes.trim(),
    };
    const ok = await save((items) => {
      if (remove) return items.filter((t) => t.id !== entry.id);
      return task
        ? items.map((t) => (t.id === entry.id ? entry : t))
        : [...items, entry];
    });
    if (ok) home();
    else setBusy(false);
  }
  const labels = {
    title: "Assignment title",
    course: "Course",
    due: "Due date",
  };
  const hints = {
    title: "e.g. Essay outline",
    course: "e.g. CSCI 4221",
    due: "YYYY-MM-DD",
  };
  return (
    <Page>
      <Action label="‹ Dashboard" disabled={busy} onPress={home} />
      <Text accessibilityRole="header" style={s.title}>
        {task ? "Edit assignment" : "Add assignment"}
      </Text>
      <View style={s.card}>
        {(Object.keys(labels) as (keyof Fields)[]).map((k) => (
          <View key={k} style={{ gap: 6, marginBottom: 8 }}>
            <Text style={s.label}>{labels[k]} *</Text>
            <TextInput
              accessibilityLabel={labels[k]}
              placeholder={hints[k]}
              placeholderTextColor="#6c7681"
              value={fields[k]}
              maxLength={k === "due" ? 10 : k === "title" ? 200 : 120}
              onChangeText={(v) => setFields((old) => ({ ...old, [k]: v }))}
              style={inputStyle}
            />
            {attempted && errors[k] ? (
              <Text accessibilityRole="alert" style={s.error}>
                {errors[k]}
              </Text>
            ) : null}
          </View>
        ))}
        <Text style={s.label}>Notes (optional)</Text>
        <TextInput
          accessibilityLabel="Notes"
          multiline
          value={notes}
          onChangeText={setNotes}
          style={inputStyle}
        />
        {task && (
          <View
            style={[s.row, { justifyContent: "space-between", minHeight: 48 }]}
          >
            <Text style={s.label}>Mark as complete</Text>
            <Switch
              accessibilityLabel="Mark as complete"
              value={done}
              onValueChange={setDone}
              trackColor={{ true: blue }}
            />
          </View>
        )}
        <View style={s.row}>
          <Action
            active
            label={task ? "Save changes" : "Save assignment"}
            disabled={busy}
            onPress={() => void submit()}
          />
          <Action label="Cancel" disabled={busy} onPress={home} />
        </View>
      </View>
      {warning ? (
        <Text accessibilityRole="alert" style={s.error}>
          {warning}
        </Text>
      ) : null}
      {task &&
        (confirm ? (
          <View style={s.card}>
            <Text style={s.heading}>Delete this assignment?</Text>
            <Text style={s.body}>{task.title}</Text>
            <View style={s.row}>
              <Action
                label="Keep assignment"
                disabled={busy}
                onPress={() => setConfirm(false)}
              />
              <Action
                danger
                label="Yes, delete"
                disabled={busy}
                onPress={() => void submit(true)}
              />
            </View>
          </View>
        ) : (
          <Action
            danger
            label="Delete assignment"
            onPress={() => setConfirm(true)}
          />
        ))}
    </Page>
  );
}
const inputStyle = {
  minHeight: 48,
  borderWidth: 1,
  borderColor: "#94a5ae",
  borderRadius: 8,
  padding: 12,
  color: ink,
  fontSize: 16,
  backgroundColor: "#fff",
};
