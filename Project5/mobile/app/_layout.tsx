import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { TrackerProvider } from "../tracker/store";
export default function Root() {
  return (
    <TrackerProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </TrackerProvider>
  );
}
