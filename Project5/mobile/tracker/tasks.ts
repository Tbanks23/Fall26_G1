export type Task = {
  id: string;
  title: string;
  course: string;
  due: string;
  done: boolean;
  notes: string;
};
export type Fields = Pick<Task, "title" | "course" | "due">;

export function dateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function validDate(value: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    dateKey(new Date(value + "T12:00:00")) === value
  );
}
export function validate(fields: Fields) {
  return {
    title: fields.title.trim() ? "" : "Enter an assignment title.",
    course: fields.course.trim() ? "" : "Enter a course.",
    due: validDate(fields.due) ? "" : "Enter a real date in YYYY-MM-DD format.",
  };
}
export function ordered(tasks: Task[]) {
  return [...tasks].sort(
    (a, b) => a.due.localeCompare(b.due) || a.title.localeCompare(b.title),
  );
}
export function samples(): Task[] {
  const today = new Date();
  function due(offset: number) {
    const date = new Date(today);
    date.setDate(date.getDate() + offset);
    return dateKey(date);
  }
  return [
    {
      id: "prototype",
      title: "Prototype screens",
      course: "CSCI 4221",
      due: due(1),
      done: false,
      notes: "",
    },
    {
      id: "matrix",
      title: "Matrix practice",
      course: "Mathematics",
      due: due(3),
      done: false,
      notes: "",
    },
    {
      id: "reading",
      title: "Reading notes",
      course: "English",
      due: due(5),
      done: true,
      notes: "",
    },
  ];
}
