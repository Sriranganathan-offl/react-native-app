import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
export const unstable_settings = {
  anchor: "(tabs)",
};
export default function RootLayout() {
 return (
    <ThemeProvider value={DarkTheme}>
      <Stack screenOptions={{ headerShown: false, animation: "fade" }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="category" />
        <Stack.Screen
          name="calling"
          options={{ presentation: "fullScreenModal" }}
        />
        <Stack.Screen name="admin" />
        <Stack.Screen name="admin-login" />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
} 
