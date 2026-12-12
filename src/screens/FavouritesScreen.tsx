import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Artwork } from "../api/artworks";
import ArtworkCard from "../components/ArtworkCard";
import { getFavourites } from "../db/favourites";
import ArtworkDetailsScreen from "./ArtworkDetailsScreen";

interface Props {
  onBack: () => void;
}

export default function FavouritesScreen({ onBack }: Props) {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedArtwork, setSelectedArtwork] =
    useState<Artwork | null>(null);

  async function loadFavourites() {
    try {
      setLoading(true);
      setError("");
      const savedArtworks = await getFavourites();
      setArtworks(savedArtworks);
    } catch (error) {
      console.error(error);
      setError("Unable to load favourites.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFavourites();
  }, []);

  if (selectedArtwork) {
    return (
      <ArtworkDetailsScreen
        artwork={selectedArtwork}
        onBack={() => {
          setSelectedArtwork(null);
          loadFavourites();
        }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Text style={styles.backText}>‹ Back</Text>
      </Pressable>

      <Text style={styles.heading}>My Favourites</Text>

      <Text style={styles.subtitle}>
        Your personal art collection
      </Text>

      {loading && (
        <ActivityIndicator size="large" color="#315C50" />
      )}

      {error !== "" && (
        <Text style={styles.message}>{error}</Text>
      )}

      {!loading && !error && artworks.length === 0 && (
        <Text style={styles.message}>
          No favourites yet. Explore and save artworks
          to build your collection.
        </Text>
      )}

      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ArtworkCard
            artwork={item}
            onPress={() => setSelectedArtwork(item)}
          />
        )}
      />

      <View>
        <Text style={styles.source}>
          Source: Cleveland Museum of Art
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F4F0",
    padding: 16,
  },
  backText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#315C50",
    marginBottom: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#23483D",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#555555",
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    color: "#555555",
    textAlign: "center",
    marginTop: 24,
  },
  source: {
    fontSize: 14,
    color: "#555555",
    textAlign: "center",
    marginTop: 16,
  },
});