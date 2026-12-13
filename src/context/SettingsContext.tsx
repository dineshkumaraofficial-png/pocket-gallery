
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import { Alert } from "react-native";
import {
    AppSettings,
    getSettings,
    saveSettings,
} from "../db/settings";

interface SettingsContextType extends AppSettings {
  ready: boolean;
  saving: boolean;
  updateSettings: (values: AppSettings) => Promise<void>;
}

const SettingsContext =
  createContext<SettingsContextType | null>(null);

export function SettingsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [settings, setSettings] = useState<AppSettings>({
    highContrast: false,
    dataSaver: false,
  });

  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings()
      .then(setSettings)
      .catch(() => {
        Alert.alert("Error", "Could not load settings.");
      })
      .finally(() => setReady(true));
  }, []);

  async function updateSettings(values: AppSettings) {
    if (!ready || saving) return;

    setSaving(true);

    try {
      await saveSettings(values);
      setSettings(values);
    } catch {
      Alert.alert("Error", "Could not save settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <SettingsContext.Provider
      value={{
        ...settings,
        ready,
        saving,
        updateSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error(
      "useSettings must be used within SettingsProvider"
    );
  }

  return context;
}
