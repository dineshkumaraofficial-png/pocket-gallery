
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
import { useSettings } from "../context/SettingsContext";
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

  const { highContrast } = useSettings();
  const styles = createStyles(highContrast);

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
      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <Pressable
              style={styles.backButton}
              onPress={onBack}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={styles.backText}>‹ Back</Text>
            </Pressable>

            <Text style={styles.heading}>
              My Favourites
            </Text>

            <Text style={styles.subtitle}>
              Your personal art collection
            </Text>

            {loading && (
              <ActivityIndicator
                size="large"
                color={highContrast ? "#FFFFFF" : "#315C50"}
              />
            )}

            {error !== "" && (
              <>
                <Text style={styles.error}>{error}</Text>

                <Pressable
                  style={styles.retryButton}
                  onPress={loadFavourites}
                  accessibilityRole="button"
                >
                  <Text style={styles.buttonText}>Retry</Text>
                </Pressable>
              </>
            )}

            {!loading && !error && artworks.length === 0 && (
              <Text style={styles.message}>
                No favourites yet. Explore and save artworks
                to build your collection.
              </Text>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <ArtworkCard
            artwork={item}
            onPress={() => setSelectedArtwork(item)}
          />
        )}
        ListFooterComponent={
          <Text style={styles.source}>
            Source: Cleveland Museum of Art
          </Text>
        }
      />
    </SafeAreaView>
  );
}

function createStyles(highContrast: boolean) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: highContrast ? "#000000" : "#F5F4F0",
    },
    content: {
      padding: 16,
      paddingBottom: 32,
    },
    backButton: {
      minHeight: 48,
      justifyContent: "center",
      marginBottom: 8,
    },
    backText: {
      fontSize: 18,
      fontWeight: "bold",
      color: highContrast ? "#FFFFFF" : "#315C50",
    },
    heading: {
      fontSize: 24,
      fontWeight: "bold",
      color: highContrast ? "#FFFFFF" : "#23483D",
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: highContrast ? "#FFFFFF" : "#555555",
      marginBottom: 20,
    },
    message: {
      fontSize: 16,
      color: highContrast ? "#FFFFFF" : "#555555",
      textAlign: "center",
      marginTop: 24,
    },
    error: {
      fontSize: 16,
      color: highContrast ? "#FF9999" : "#A12626",
      textAlign: "center",
      marginVertical: 12,
    },
    retryButton: {
      backgroundColor: highContrast ? "#FFFFFF" : "#315C50",
      minHeight: 48,
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
    buttonText: {
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
      color: highContrast ? "#000000" : "#FFFFFF",
    },
    source: {
      fontSize: 14,
      color: highContrast ? "#FFFFFF" : "#555555",
      textAlign: "center",
      marginTop: 16,
    },
  });
}
