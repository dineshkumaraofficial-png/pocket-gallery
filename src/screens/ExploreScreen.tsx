import { useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Keyboard,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Artwork } from "../api/artworks";
import ArtworkCard from "../components/ArtworkCard";
import { useArtworks } from "../hooks/useArtworks";
import ArtworkDetailsScreen from "./ArtworkDetailsScreen";
import FavouritesScreen from "./FavouritesScreen";

export default function ExploreScreen() {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);  
  const [showFavourites, setShowFavourites] = useState(false);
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
      <Text style={styles.heading}>Pocket Gallery</Text>

      <Text style={styles.subtitle}>
        Discover art from around the world
      </Text>
<Pressable
  style={styles.button}
  onPress={() => setShowFavourites(true)}
  accessibilityRole="button"
>
  <Text style={styles.buttonText}>
    My Favourites
  </Text>
</Pressable>
      <TextInput
        style={styles.input}
        placeholder="Search artworks"
        placeholderTextColor="#666666"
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
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>

      {loading && (
        <View style={styles.status}>
          <ActivityIndicator size="large" color="#315C50" />
          <Text style={styles.message}>
            Loading artworks...
          </Text>
        </View>
      )}

      {error !== "" && (
        <View style={styles.status}>
          <Text style={styles.error}>{error}</Text>

          <Pressable
            style={styles.button}
            onPress={artworks.length > 0 ? loadMore : search}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Retry</Text>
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

      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ArtworkCard
            artwork={item}
     onPress={() => setSelectedArtwork(item)}
          />
        )}
        ListFooterComponent={
          hasMore && !loading && !error ? (
            <Pressable
              style={styles.button}
              onPress={loadMore}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>
                Load more
              </Text>
            </Pressable>
          ) : undefined
        }
      />

      <Text style={styles.source}>
        Source: Cleveland Museum of Art
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F6F0",
    padding: 16,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#23483D",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: "#555555",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#888888",
    borderRadius: 10,
    padding: 14,
    fontSize: 18,
    minHeight: 50,
    color: "#222222",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#315C50",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    minHeight: 48,
    marginBottom: 14,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  status: {
    paddingVertical: 16,
  },
  message: {
    fontSize: 16,
    color: "#555555",
    textAlign: "center",
    marginVertical: 14,
  },
  error: {
    fontSize: 16,
    color: "#A12626",
    textAlign: "center",
    marginBottom: 12,
  },
  source: {
    fontSize: 14,
    color: "#555555",
    textAlign: "center",
    marginTop: 10,
  },
});