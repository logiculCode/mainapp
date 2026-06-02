import { useTheme } from "@/theme/themecontext";
import { StyleSheet, Switch, Text, View } from "react-native";

export default function SettingsPage() {
  const { theme, mode, toggleTheme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* <Text style={[styles.title, { color: theme.textPrimary }]}>Settings</Text> */}

      <View style={[styles.settingItem, { borderBottomColor: theme.border }]}>
        <Text style={[styles.settingLabel, { color: theme.textPrimary }]}>
          Dark Mode
        </Text>
        <Switch
          value={mode === "dark"}
          onValueChange={toggleTheme}
          trackColor={{ false: theme.border, true: theme.primary }}
          thumbColor={mode === "dark" ? theme.accent : theme.secondary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
});
