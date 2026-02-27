import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "hsl(240, 10%, 3.9%)" },
          headerTintColor: "hsl(0, 0%, 98%)",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Citadel UI" }} />
        <Stack.Screen
          name="storybook"
          options={{ headerShown: false }}
        />
      </Stack>
    </>
  );
}
