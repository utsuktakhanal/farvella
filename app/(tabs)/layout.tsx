import React from "react";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#fff" },
        animation: "fade",
      }}
    >
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="profile" options={{ title: "Profile" }} />
      <Stack.Screen name="help-ticket" options={{ title: "Help Ticket" }} />
      <Stack.Screen name="trip-details" options={{ title: "Trip Details" }} />
    </Stack>
  );
}
