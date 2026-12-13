import { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { Artwork } from "../api/artworks";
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

  const imageUri =
    getLocalImageUri(artwork.id) ||
    artwork.thumbnailUrl ||
    artwork.imageUrl;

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

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DADDD8",
    minHeight: 100,
    gap: 12,
  },
  pressed: {
    backgroundColor: "#E2EBE6",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: "#E5E5E5",
  },
  placeholder: {
    width: 80,
    minHeight: 80,
    borderRadius: 8,
    backgroundColor: "#E5E5E5",
    justifyContent: "center",
    alignItems: "center",
    padding: 4,
  },
  placeholderText: {
    color: "#444444",
    fontSize: 12,
    textAlign: "center",
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2925",
    marginBottom: 6,
  },
  artist: {
    fontSize: 16,
    color: "#555555",
  },
  arrow: {
    fontSize: 28,
    color: "#315C50",
  },
});