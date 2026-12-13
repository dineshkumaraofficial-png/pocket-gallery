
import { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { Artwork } from "../api/artworks";
import { useSettings } from "../context/SettingsContext";
import { getLocalImageUri } from "../utils/imageStorage";

interface Props {
  artwork: Artwork;
  onPress: () => void;
}

export default function ArtworkCard({
  artwork,
  onPress,
}: Props) {
  const [failed, setFailed] = useState(false);
  const { highContrast, dataSaver } = useSettings();

  const styles = createStyles(highContrast);

  const imageUri =
    getLocalImageUri(artwork.id) ||
    artwork.thumbnailUrl ||
    (dataSaver ? null : artwork.imageUrl);

  useEffect(() => {
    setFailed(false);
  }, [artwork.id, imageUri]);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${artwork.title}, by ${artwork.artist}`}
      accessibilityHint="Opens artwork details"
    >
      {imageUri && !failed ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setFailed(true)}
          accessibilityLabel={`Image of ${artwork.title}`}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            No image
          </Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.title}>
          {artwork.title}
        </Text>

        <Text style={styles.artist}>
          {artwork.artist}
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

function createStyles(highContrast: boolean) {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: highContrast ? "#000000" : "#FFFFFF",
      padding: 12,
      marginBottom: 12,
      borderRadius: 12,
      borderWidth: highContrast ? 2 : 1,
      borderColor: highContrast ? "#FFFFFF" : "#DADDD8",
      minHeight: 100,
      gap: 12,
    },
    pressed: {
      backgroundColor: highContrast ? "#333333" : "#E2EBE6",
    },
    image: {
      width: 80,
      height: 80,
      borderRadius: 8,
      backgroundColor: highContrast ? "#222222" : "#E5E5E5",
    },
    placeholder: {
      width: 80,
      minHeight: 80,
      borderRadius: 8,
      backgroundColor: highContrast ? "#222222" : "#E5E5E5",
      justifyContent: "center",
      alignItems: "center",
      padding: 4,
    },
    placeholderText: {
      color: highContrast ? "#FFFFFF" : "#444444",
      fontSize: 12,
      textAlign: "center",
    },
    info: {
      flex: 1,
    },
    title: {
      fontSize: 18,
      fontWeight: "bold",
      color: highContrast ? "#FFFFFF" : "#1F2925",
      marginBottom: 6,
    },
    artist: {
      fontSize: 16,
      color: highContrast ? "#FFFFFF" : "#555555",
    },
    arrow: {
      fontSize: 28,
      color: highContrast ? "#FFFFFF" : "#315C50",
    },
  });
}
