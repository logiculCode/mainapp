import { useTheme } from "@/theme/themecontext";
import { Checkbox } from "expo-checkbox";
import { TrashIcon } from "phosphor-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ToDoItem({
  taskName,
  isTaskDone,
  onDelete,
}: {
  taskName: string;
  isTaskDone: boolean;
  onDelete?: () => void;
}) {
  const { theme } = useTheme();
  const [isDone, setDone] = useState<boolean>(isTaskDone);
  return (
    <View
      style={[
        styles.main,
        { backgroundColor: theme.surface, borderBottomColor: theme.border },
      ]}
    >
      <Checkbox
        color={isDone ? theme.secondary : theme.primary}
        value={isDone}
        onValueChange={() => setDone(!isDone)}
        style={styles.checkbox}
      />
      <Text
        style={[
          {
            ...styles.taskName,
            textDecorationLine: isDone ? "line-through" : "none",
            color: theme.textPrimary,
          },
        ]}
      >
        {taskName}
      </Text>

      {/* <ArrowUpIcon size={16}/>
      <ArrowDownIcon size={16}/> */}

      <Pressable
        onPress={() => onDelete && onDelete()}
        style={styles.deleteButton}
      >
        <TrashIcon size={18} color={theme.accent} weight="bold" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderRadius: 5,
  },
  checkbox: {
    marginRight: 12,
  },
  taskName: {
    fontSize: 18,
    flex: 1,
  },
  deleteButton: {
    padding: 6,
    marginLeft: 8,
  },
});
