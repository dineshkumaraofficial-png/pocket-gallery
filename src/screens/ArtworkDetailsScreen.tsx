
import { useEffect, useState } from "react";
import {
    Alert,
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Artwork } from "../api/artworks";
import { useSettings } from "../context/SettingsContext";
import {
    isFavourite,
    removeFavourite,
    saveFavourite,
} from "../db/favourites";
import { getLocalImageUri } from "../utils/imageStorage";

interface Props {
  artwork: Artwork;
  onBack: () => void;
}

export default function ArtworkDetailsScreen({
  artwork,
  onBack,
}: Props) {
  const [saved, setSaved] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [localImageUri, setLocalImageUri] =
    useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);

  const { highContrast, dataSaver } = useSettings();
  const styles = createStyles(highContrast);

  const imageUri =
    localImageUri ||
    (dataSaver
      ? artwork.thumbnailUrl
      : artwork.imageUrl || artwork.thumbnailUrl);

  useEffect(() => {
    setImageFailed(false);
  }, [artwork.id, imageUri]);

  useEffect(() => {
    setLocalImageUri(getLocalImageUri(artwork.id));

    isFavourite(artwork.id)
      .then(setSaved)
      .catch((error) => {
        console.error(error);
      });
  }, [artwork.id]);

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        style={styles.backButton}
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Text style={styles.backText}>‹ Back</Text>
      </Pressable>

      <ScrollView contentContainerStyle={styles.content}>
        {imageUri && !imageFailed ? (
          <>
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              resizeMode="contain"
              accessibilityLabel={artwork.title}
              onError={() => setImageFailed(true)}
            />

            <Pressable
              style={styles.viewButton}
              onPress={() => setFullScreen(true)}
              accessibilityRole="button"
              accessibilityLabel="View artwork full screen"
            >
              <Text style={styles.buttonText}>
                View full screen
              </Text>
            </Pressable>
          </>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.description}>
              Image unavailable
            </Text>
          </View>
        )}

        <Text style={styles.title}>
          {artwork.title}
        </Text>

        <Text style={styles.artist}>
          {artwork.artist}
        </Text>

        <Text style={styles.date}>
          {artwork.date || "Date unknown"}
        </Text>

        <Text style={styles.sectionTitle}>
          About the artwork
        </Text>

        <Text style={styles.description}>
          {artwork.description ||
            "No description available."}
        </Text>

        <Pressable
          style={styles.saveButton}
          accessibilityRole="button"
          accessibilityState={{
            disabled: saving || saved === null,
          }}
          disabled={saving || saved === null}
          onPress={async () => {
            if (saving || saved === null) return;

            setSaving(true);

            try {
              if (saved) {
                await removeFavourite(artwork.id);
                setSaved(false);

                Alert.alert(
                  "Success",
                  "Artwork removed from Favourites."
                );
              } else {
                await saveFavourite(artwork);

                setLocalImageUri(
                  getLocalImageUri(artwork.id)
                );

                setSaved(true);

                Alert.alert(
                  "Success",
                  "Artwork saved to Favourites."
                );
              }
            } catch (error) {
              console.error(error);

              Alert.alert(
                "Error",
                "Unable to update Favourites. Please try again."
              );
            } finally {
              setSaving(false);
            }
          }}
        >
          <Text style={styles.buttonText}>
            {saving
              ? "Please wait..."
              : saved === null
                ? "Checking..."
                : saved
                  ? "Remove from Favourites"
                  : "Save to Favourites"}
          </Text>
        </Pressable>

        <Text style={styles.source}>
          Source: Cleveland Museum of Art
        </Text>
      </ScrollView>

      <Modal
        visible={fullScreen}
        animationType="fade"
        presentationStyle="fullScreen"
        onRequestClose={() => setFullScreen(false)}
      >
        <SafeAreaView style={styles.fullScreenContainer}>
          <Pressable
            style={styles.closeButton}
            onPress={() => setFullScreen(false)}
            accessibilityRole="button"
            accessibilityLabel="Close full-screen artwork"
          >
            <Text style={styles.closeText}>
              Close full screen
            </Text>
          </Pressable>

          {imageUri && (
            <Image
              source={{ uri: imageUri }}
              style={styles.fullScreenImage}
              resizeMode="contain"
              accessibilityLabel={artwork.title}
            />
          )}

          <Text style={styles.fullScreenTitle}>
            {artwork.title}
          </Text>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

function createStyles(highContrast: boolean) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: highContrast ? "#000000" : "#F5F4EF",
    },
    backButton: {
      padding: 16,
      minHeight: 48,
    },
    backText: {
      fontSize: 20,
      fontWeight: "600",
      color: highContrast ? "#FFFFFF" : "#315C50",
    },
    content: {
      padding: 16,
      paddingBottom: 32,
    },
    image: {
      width: "100%",
      height: 320,
      backgroundColor: highContrast ? "#222222" : "#E8E8E8",
      borderRadius: 12,
    },
    placeholder: {
      height: 320,
      backgroundColor: highContrast ? "#222222" : "#E8E8E8",
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
    },
    title: {
      fontSize: 28,
      fontWeight: "bold",
      color: highContrast ? "#FFFFFF" : "#23483D",
      marginTop: 20,
    },
    artist: {
      fontSize: 18,
      color: highContrast ? "#FFFFFF" : "#444444",
      marginTop: 8,
    },
    date: {
      fontSize: 16,
      color: highContrast ? "#FFFFFF" : "#555555",
      marginTop: 6,
    },
    sectionTitle: {
      fontSize: 21,
      fontWeight: "bold",
      color: highContrast ? "#FFFFFF" : "#23483D",
      marginTop: 24,
      marginBottom: 10,
    },
    description: {
      fontSize: 17,
      lineHeight: 26,
      color: highContrast ? "#FFFFFF" : "#333333",
    },
    saveButton: {
      backgroundColor: highContrast ? "#FFFFFF" : "#315C50",
      padding: 16,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      minHeight: 48,
      marginTop: 24,
    },
    viewButton: {
      backgroundColor: highContrast ? "#FFFFFF" : "#315C50",
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      minHeight: 48,
      marginTop: 12,
    },
    buttonText: {
      color: highContrast ? "#000000" : "#FFFFFF",
      fontSize: 17,
      fontWeight: "bold",
    },
    source: {
      fontSize: 14,
      color: highContrast ? "#FFFFFF" : "#555555",
      textAlign: "center",
      marginTop: 20,
    },
    fullScreenContainer: {
      flex: 1,
      backgroundColor: "#000000",
      padding: 16,
    },
    fullScreenImage: {
      flex: 1,
      width: "100%",
    },
    closeButton: {
      backgroundColor: "#FFFFFF",
      minHeight: 48,
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    closeText: {
      color: "#000000",
      fontSize: 17,
      fontWeight: "bold",
    },
    fullScreenTitle: {
      color: "#FFFFFF",
      fontSize: 18,
      textAlign: "center",
      paddingVertical: 16,
    },
  });
}
