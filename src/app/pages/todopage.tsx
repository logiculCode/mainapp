import { getData, storeData } from "@/data/db";
import { Task } from "@/data/task";
import { useTheme } from "@/theme/themecontext";
import FAB from "@/util/fab";
import AddTaskModal from "@/util/modal/addtaskmodal";
import ToDoItem from "@/util/todoitem";
import { router } from "expo-router";
import { GearIcon, SunIcon } from "phosphor-react-native";
import { useCallback, useEffect, useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HeaderBar = ({ theme }: { theme: any }) => (
  <View style={[styles.headerBar, { backgroundColor: theme.surface }]}>
    <Text style={[styles.heading, { color: theme.textPrimary }]}>
      My ToDo List
    </Text>
    <TouchableOpacity onPress={() => router.navigate("/pages/settingspage")}>
      <GearIcon color={theme.textPrimary} weight="bold" size={26} />
    </TouchableOpacity>
  </View>
);

export default function ToDoPage() {
  const { theme } = useTheme();
  const [sheetIndex, setSheetIndex] = useState<number>(-1);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await getData();
        setTasks(storedTasks);
      } catch (error) {
        console.error("Failed to load tasks", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadTasks();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      storeData(tasks);
    }
  }, [tasks, isLoading]);

  const addTask = useCallback((taskName: string) => {
    const trimmedName = taskName.trim();
    if (!trimmedName) return;
    setTasks((prevTasks) => [...prevTasks, new Task(trimmedName, false)]);
  }, []);

  const deleteTask = useCallback((index: number) => {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
  }, []);

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: theme.surface }]}
    >
      <StatusBar animated backgroundColor={theme.background} />
      <HeaderBar theme={theme} />
      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            No tasks added yet
          </Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          style={[styles.scrollView, { backgroundColor: theme.background }]}
        >
          {tasks.map((task, i) => (
            <ToDoItem
              key={`${task.name}-${i}`}
              taskName={task.name}
              isTaskDone={task.isDone}
              onDelete={() => deleteTask(i)}
            />
          ))}
        </ScrollView>
      )}
      <FAB action={() => setSheetIndex(1)} />
      <AddTaskModal
        sheetIndex={sheetIndex}
        onIndexChange={setSheetIndex}
        onAddTask={addTask}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
  },
  scrollView: {},
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
  },
});
