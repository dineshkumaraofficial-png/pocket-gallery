
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Artwork } from "../api/artworks";
import ArtworkCard from "../components/ArtworkCard";
import { useSettings } from "../context/SettingsContext";
import { useArtworks } from "../hooks/useArtworks";
import ArtworkDetailsScreen from "./ArtworkDetailsScreen";
import FavouritesScreen from "./FavouritesScreen";
import SettingsScreen from "./SettingsScreen";

export default function ExploreScreen() {
  const [selectedArtwork, setSelectedArtwork] =
    useState<Artwork | null>(null);

  const [showFavourites, setShowFavourites] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const { highContrast } = useSettings();
  const styles = createStyles(highContrast);

  const {
    query,
    setQuery,
    artworks,
    loading,
    error,
    searched,
    hasMore,
    search,
    loadMore,
  } = useArtworks();

  if (showSettings) {
    return (
      <SettingsScreen
        onBack={() => setShowSettings(false)}
      />
    );
  }

  if (showFavourites) {
    return (
      <FavouritesScreen
        onBack={() => setShowFavourites(false)}
      />
    );
  }

  if (selectedArtwork) {
    return (
      <ArtworkDetailsScreen
        artwork={selectedArtwork}
        onBack={() => setSelectedArtwork(null)}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <Text style={styles.heading}>
              Pocket Gallery
            </Text>

            <Text style={styles.subtitle}>
              Discover art from around the world
            </Text>

            <View style={styles.navigation}>
              <Pressable
                style={[styles.button, styles.navigationButton]}
                onPress={() => setShowFavourites(true)}
                accessibilityRole="button"
              >
                <Text style={styles.buttonText}>
                  My Favourites
                </Text>
              </Pressable>

              <Pressable
                style={[styles.button, styles.navigationButton]}
                onPress={() => setShowSettings(true)}
                accessibilityRole="button"
              >
                <Text style={styles.buttonText}>
                  Settings
                </Text>
              </Pressable>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Search artworks"
              placeholderTextColor={
                highContrast ? "#DDDDDD" : "#666666"
              }
              value={query}
              onChangeText={setQuery}
              accessibilityLabel="Search artworks"
              returnKeyType="search"
              onSubmitEditing={() => {
                Keyboard.dismiss();
                search();
              }}
            />

            <Pressable
              style={styles.button}
              onPress={() => {
                Keyboard.dismiss();
                search();
              }}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>
                Search
              </Text>
            </Pressable>

            {loading && (
              <View style={styles.status}>
                <ActivityIndicator
                  size="large"
                  color={
                    highContrast ? "#FFFFFF" : "#315C50"
                  }
                />

                <Text style={styles.message}>
                  Loading artworks...
                </Text>
              </View>
            )}

            {error !== "" && (
              <View style={styles.status}>
                <Text style={styles.error}>
                  {error}
                </Text>

                <Pressable
                  style={styles.button}
                  onPress={
                    artworks.length > 0 ? loadMore : search
                  }
                  accessibilityRole="button"
                >
                  <Text style={styles.buttonText}>
                    Retry
                  </Text>
                </Pressable>
              </View>
            )}

            {!loading && !error && !searched && (
              <Text style={styles.message}>
                Search for an artist, painting or subject.
              </Text>
            )}

            {!loading &&
              !error &&
              searched &&
              artworks.length === 0 && (
                <Text style={styles.message}>
                  No artworks found. Try another search.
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
          <View>
            {hasMore && !loading && !error && (
              <Pressable
                style={styles.button}
                onPress={loadMore}
                accessibilityRole="button"
              >
                <Text style={styles.buttonText}>
                  Load more
                </Text>
              </Pressable>
            )}

            <Text style={styles.source}>
              Source: Cleveland Museum of Art
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function createStyles(highContrast: boolean) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: highContrast ? "#000000" : "#F7F6F0",
    },
    content: {
      padding: 16,
      paddingBottom: 32,
    },
    heading: {
      fontSize: 30,
      fontWeight: "bold",
      color: highContrast ? "#FFFFFF" : "#23483D",
      marginBottom: 6,
    },
    subtitle: {
      fontSize: 16,
      color: highContrast ? "#FFFFFF" : "#555555",
      marginBottom: 20,
    },
    navigation: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
    },
    navigationButton: {
      flexGrow: 1,
      flexShrink: 1,
      maxWidth: "100%",
    },
    input: {
      backgroundColor: highContrast ? "#000000" : "#FFFFFF",
      borderWidth: highContrast ? 2 : 1,
      borderColor: highContrast ? "#FFFFFF" : "#888888",
      borderRadius: 10,
      padding: 14,
      fontSize: 18,
      minHeight: 50,
      color: highContrast ? "#FFFFFF" : "#222222",
      marginBottom: 10,
    },
    button: {
      backgroundColor: highContrast ? "#FFFFFF" : "#315C50",
      padding: 14,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      minHeight: 48,
      marginBottom: 14,
    },
    buttonText: {
      color: highContrast ? "#000000" : "#FFFFFF",
      fontSize: 18,
      fontWeight: "bold",
      textAlign: "center",
    },
    status: {
      paddingVertical: 16,
    },
    message: {
      fontSize: 16,
      color: highContrast ? "#FFFFFF" : "#555555",
      textAlign: "center",
      marginVertical: 14,
    },
    error: {
      fontSize: 16,
      color: highContrast ? "#FF9999" : "#A12626",
      textAlign: "center",
      marginBottom: 12,
    },
    source: {
      fontSize: 14,
      color: highContrast ? "#FFFFFF" : "#555555",
      textAlign: "center",
      marginTop: 10,
    },
  });
}
