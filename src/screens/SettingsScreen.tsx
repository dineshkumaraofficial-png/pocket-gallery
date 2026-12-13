
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../context/SettingsContext";

interface Props {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: Props) {
  const {
    highContrast,
    dataSaver,
    ready,
    saving,
    updateSettings,
  } = useSettings();

  const background = highContrast ? "#000000" : "#F7F6F0";
  const foreground = highContrast ? "#FFFFFF" : "#222222";
  const surface = highContrast ? "#171717" : "#FFFFFF";

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          style={[
            styles.button,
            {
              backgroundColor: highContrast
                ? "#FFFFFF"
                : "#315C50",
            },
          ]}
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text
            style={[
              styles.buttonText,
              { color: highContrast ? "#000000" : "#FFFFFF" },
            ]}
          >
            Back
          </Text>
        </Pressable>

        <Text style={[styles.title, { color: foreground }]}>
          Settings
        </Text>

        <View style={[styles.card, { backgroundColor: surface }]}>
          <Text style={[styles.heading, { color: foreground }]}>
            High contrast
          </Text>

          <Text style={[styles.description, { color: foreground }]}>
            Increase visual contrast for improved readability.
          </Text>

          <Switch
            value={highContrast}
            disabled={!ready || saving}
            accessibilityLabel="High contrast mode"
            onValueChange={(value) =>
              updateSettings({
                highContrast: value,
                dataSaver,
              })
            }
          />
        </View>

        <View style={[styles.card, { backgroundColor: surface }]}>
          <Text style={[styles.heading, { color: foreground }]}>
            Data saver
          </Text>

          <Text style={[styles.description, { color: foreground }]}>
            Reduce mobile data usage by preferring smaller images.
          </Text>

          <Switch
            value={dataSaver}
            disabled={!ready || saving}
            accessibilityLabel="Data saver mode"
            onValueChange={(value) =>
              updateSettings({
                highContrast,
                dataSaver: value,
              })
            }
          />
        </View>

        <Text style={[styles.description, { color: foreground }]}>
          Your preferences are saved automatically on this device.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 20,
  },
  button: {
    minHeight: 48,
    padding: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    marginBottom: 8,
  },
});
