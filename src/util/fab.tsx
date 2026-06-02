import { useTheme } from "@/theme/themecontext";
import BottomSheet from "@expo/ui/community/bottom-sheet";
import { PlusIcon } from "phosphor-react-native";
import { useRef } from "react";
import { Pressable, StyleSheet } from "react-native";

export default function FAB({ action }: { action: () => void }) {
  const { theme } = useTheme();
  const sheetref = useRef<BottomSheet>(null);
  return (
    <Pressable
      style={({ pressed }) => [
        styles.main,
        { backgroundColor: theme.secondary },
        pressed && { backgroundColor: theme.primary },
      ]}
      onPress={() => action()}
    >
      <PlusIcon color={theme.textPrimary} weight="bold" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  main: {
    position: "absolute",
    right: 25,
    bottom: 70,
    padding: 10,
    borderRadius: 50,
  },
});
