import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useTracker } from "../../tracker/store";
import { ordered } from "../../tracker/tasks";
import { Action, blue, ink, Page, s } from "../../tracker/ui";

function shortDate(value: string) {
  return new Date(value + "T12:00:00").toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
function edit(id: string) {
  router.push({ pathname: "/assignment", params: { id } });
}
export default function Dashboard() {
  const { tasks, ready, warning } = useTracker();
  const [course, setCourse] = useState<string | null>(null);
  const [status, setStatus] = useState("All");
  const courses = [...new Set(tasks.map((t) => t.course))].sort();
  const selected = course && courses.includes(course) ? course : null;
  const visible = ordered(
    tasks.filter(
      (t) =>
        (selected === null || t.course === selected) &&
        (status === "All" || t.done === (status === "Completed")),
    ),
  );
  const next = visible.find((t) => !t.done);
  const completed = tasks.filter((t) => t.done).length;
  return (
    <Page>
      <Text style={[s.label, { color: blue, letterSpacing: 1.5 }]}>
        STUDENT TASK TRACKER
      </Text>
      <Text accessibilityRole="header" style={s.title}>
        Assignment dashboard
      </Text>
      {warning ? (
        <Text accessibilityRole="alert" style={s.error}>
          {warning}
        </Text>
      ) : null}
      {!ready ? (
        <Text style={s.body}>
          {warning ? "Tracker unavailable" : "Opening tracker…"}
        </Text>
      ) : (
        <>
          <View style={s.row}>
            {[
              ["Total", tasks.length],
              ["To do", tasks.length - completed],
              ["Completed", completed],
            ].map(([label, count]) => (
              <View
                key={label}
                style={[s.card, { flex: 1, minWidth: 85, padding: 12 }]}
              >
                <Text style={s.label}>{label}</Text>
                <Text style={s.title}>{count}</Text>
              </View>
            ))}
          </View>
          {next && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={"Next up: " + next.title}
              onPress={() => edit(next.id)}
              style={({ pressed }) => ({
                backgroundColor: ink,
                padding: 20,
                borderRadius: 16,
                gap: 8,
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <Text
                style={{
                  color: "#e9c678",
                  fontWeight: "700",
                  letterSpacing: 1.5,
                }}
              >
                NEXT UP
              </Text>
              <Text style={[s.heading, { color: "white", fontSize: 26 }]}>
                {next.title}
              </Text>
              <Text style={{ color: "#e1eafa" }}>
                {next.course} · Due {shortDate(next.due)} ↗
              </Text>
            </Pressable>
          )}
          <View style={[s.row, { justifyContent: "space-between" }]}>
            <Text style={s.heading}>Assignments</Text>
            <Action
              label="+ Add assignment"
              active
              onPress={() => router.push("/assignment")}
            />
          </View>
          <View style={s.card}>
            <Text style={s.label}>Course</Text>
            <View style={s.row}>
              <Action
                label="All courses"
                active={!selected}
                onPress={() => setCourse(null)}
              />
              {courses.map((c) => (
                <Action
                  key={c}
                  label={c}
                  active={selected === c}
                  onPress={() => setCourse(c)}
                />
              ))}
            </View>
            <Text style={s.label}>Status</Text>
            <View style={s.row}>
              {["All", "To do", "Completed"].map((st) => (
                <Action
                  key={st}
                  label={st}
                  active={status === st}
                  onPress={() => setStatus(st)}
                />
              ))}
            </View>
            {(selected || status !== "All") && (
              <Action
                label="Clear filters"
                onPress={() => {
                  setCourse(null);
                  setStatus("All");
                }}
              />
            )}
          </View>
          {visible.map((t) => (
            <View key={t.id} style={s.card}>
              <View style={[s.row, { justifyContent: "space-between" }]}>
                <Text style={[s.label, { color: blue }]}>{t.course}</Text>
                <Text
                  style={{
                    color: t.done ? "#206347" : "#79521c",
                    fontWeight: "600",
                  }}
                >
                  {t.done ? "✓ Completed" : "● To do"}
                </Text>
              </View>
              <Text style={s.heading}>{t.title}</Text>
              <View style={[s.row, { justifyContent: "space-between" }]}>
                <Text style={s.body}>Due {shortDate(t.due)}</Text>
                <Action label="Edit" onPress={() => edit(t.id)} />
              </View>
            </View>
          ))}
          {!visible.length && (
            <Text style={s.body}>
              {tasks.length
                ? "No assignments match these filters."
                : "No assignments yet. Add your first assignment."}
            </Text>
          )}
        </>
      )}
    </Page>
  );
}
