import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { samples, Task, validDate } from "./tasks";

const key = "student-task-tracker/assignments/v1";
type Store = {
  tasks: Task[];
  ready: boolean;
  warning: string;
  save: (change: (tasks: Task[]) => Task[]) => Promise<boolean>;
};
const Context = createContext<Store | null>(null);
export function useTracker() {
  return useContext(Context)!;
}
export function TrackerProvider({ children }: React.PropsWithChildren) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);
  const [warning, setWarning] = useState("");
  const current = useRef<Task[]>([]);
  const locked = useRef(false);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(key);
        const items = raw === null ? samples() : JSON.parse(raw);
        if (
          !Array.isArray(items) ||
          !items.every(
            (t) =>
              t &&
              ["id", "title", "course", "due", "notes"].every(
                (k) => typeof t[k] === "string",
              ) &&
              validDate(t.due) &&
              typeof t.done === "boolean",
          )
        )
          throw Error();
        if (raw === null)
          await AsyncStorage.setItem(key, JSON.stringify(items));
        if (active) {
          current.current = items;
          setTasks(items);
          setReady(true);
        }
      } catch {
        if (active)
          setWarning(
            "Could not open your saved tracker. Check device storage and restart to try again.",
          );
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);
  async function save(change: (list: Task[]) => Task[]) {
    if (!ready || locked.current) return false;
    locked.current = true;
    try {
      const next = change(current.current);
      await AsyncStorage.setItem(key, JSON.stringify(next));
      current.current = next;
      setTasks(next);
      setWarning("");
      return true;
    } catch {
      setWarning(
        "Your change could not be saved. Check device storage and try again.",
      );
      return false;
    } finally {
      locked.current = false;
    }
  }
  return (
    <Context.Provider value={{ tasks, ready, warning, save }}>
      {children}
    </Context.Provider>
  );
}
