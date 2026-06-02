import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
// import { useTheme } from "@/theme/ThemeContext";
import { useTheme } from "@/theme/themecontext";

export default function PageLayout() {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }} edges={{top:'off'}}>
      <Stack>
        <Stack.Screen name="todopage" options={{ headerShown: false }} />
        <Stack.Screen
          name="settingspage"
          options={{
            headerShown: true,
            headerTitle: "Settings",
            headerStyle: { backgroundColor: theme.surface },
            headerTintColor: theme.textPrimary,
            headerTitleStyle: { color: theme.textPrimary },
          }}
        />
      </Stack>
    </SafeAreaView>
  );
}
