import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "./task";

const TASK_STORAGE_KEY = "tasks";

export const storeData = async (tasks: Task[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(tasks);
    await AsyncStorage.setItem(TASK_STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error("Error storing tasks:", error);
    throw error;
  }
};

export const getData = async (): Promise<Task[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(TASK_STORAGE_KEY);
    if (jsonValue === null) {
      return [];
    }
    const parsed = JSON.parse(jsonValue);
    // Reconstruct Task instances from plain objects
    return parsed.map((item: any) => new Task(item.name, item.isDone));
  } catch (error) {
    console.error("Error retrieving tasks:", error);
    return [];
  }
};
