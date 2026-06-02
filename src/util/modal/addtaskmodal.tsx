import { useTheme } from "@/theme/themecontext";
import BottomSheet, {
    BottomSheetTextInput,
    BottomSheetView,
} from "@expo/ui/community/bottom-sheet";
import { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export default function AddTaskModal({
  sheetIndex,
  onIndexChange,
  onAddTask,
}: {
  sheetIndex: number;
  onIndexChange: (index: number) => void;
  onAddTask: (taskName: string) => void;
}) {
  const { theme } = useTheme();
  const [taskName, setTaskName] = useState<string>("");

  const addTask = () => {
    const trimmedTask = taskName.trim();
    if (!trimmedTask) return;

    onAddTask(trimmedTask);
    onIndexChange(-1);
    setTaskName("");
  };

  return (
    <BottomSheet
      snapPoints={["25%", "50%"]}
      index={sheetIndex}
      enablePanDownToClose
      onClose={() => onIndexChange(-1)}
      backgroundStyle={{ backgroundColor: theme.background }}
    >
      <BottomSheetView
        style={[styles.main, { backgroundColor: theme.background }]}
      >
        <BottomSheetTextInput
          value={taskName}
          style={[
            styles.input,
            {
              borderColor: theme.border,
              backgroundColor: theme.surface,
              color: theme.textPrimary,
            },
          ]}
          placeholder="Enter task"
          placeholderTextColor={theme.textSecondary}
          onChangeText={setTaskName}
          returnKeyType="done"
          onSubmitEditing={addTask}
        />
        <Pressable
          style={[styles.addTask, { backgroundColor: theme.accent }]}
          onPress={addTask}
          accessibilityRole="button"
        >
          <Text style={[styles.addTaskText, { color: theme.surface }]}>
            Add Task
          </Text>
        </Pressable>
      </BottomSheetView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    maxHeight: "50%",
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    fontSize: 16,
  },
  addTask: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  addTaskText: {
    fontWeight: "700",
  },
});
