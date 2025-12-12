import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import SearchBar from "../components/SearchBar";
import DestinationCard from "../components/DestinationCard";
import ItineraryCard from "../components/Itinerary";
import { theme } from "../lib/theme";
import { useState } from "react";

const featuredDestinations = [
  {
    id: "1",
    title: "Pokhara",
    location: "Kaski, Nepal",
    image: require("../assets/images/pokhara.jpg"),
    rating: 4.9,
  },
  {
    id: "2",
    title: "Mustang",
    location: "Upper Mustang, Nepal",
    image: require("../assets/images/mustang.jpg"),
    rating: 4.8,
  },
  {
    id: "3",
    title: "Kathmandu",
    location: "Bagmati Province",
    image: require("../assets/images/kathmandu.jpg"),
    rating: 4.7,
  },
  {
    id: "4",
    title: "Lumbini",
    location: "Rupandehi, Nepal",
    image: require("../assets/images/lumbini.jpg"),
    rating: 4.9,
  },
];

const userItineraries = [
  {
    id: "1",
    title: "Kathmandu Valley Trip",
    destination: "Kathmandu, Bhaktapur, Lalitpur",
    startDate: "Dec 10",
    endDate: "Dec 14",
    tripDays: 4,
  },
  {
    id: "2",
    title: "Annapurna Trek",
    destination: "Annapurna Region, Nepal",
    startDate: "Nov 20",
    endDate: "Dec 2",
    tripDays: 12,
  },
  {
    id: "3",
    title: "Mustang Winter Tour",
    destination: "Jomsom, Muktinath, Kagbeni",
    startDate: "Jan 5",
    endDate: "Jan 13",
    tripDays: 8,
  },
];

export default function HomeScreen() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        {/* Header with Logo and Profile Button */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>Farvella</Text>
            <Text style={styles.tagline}>Plan your next adventure</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => router.push("/profilescreen")}
          >
            <MaterialIcons
              name="account-circle"
              size={28}
              color={theme.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Main Content - Scrollable */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <SearchBar value={searchValue} onChangeText={setSearchValue} />
          </View>

          {/* Featured Destinations Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured Destinations</Text>
            <FlatList
              data={featuredDestinations}
              renderItem={({ item }) => (
                <DestinationCard
                  id={item.id}
                  title={item.title}
                  location={item.location}
                  image={item.image}
                  rating={item.rating}
                  onPress={() =>
                    router.push({
                      pathname: "/trip-detail",
                      params: { destination: item.title },
                    })
                  }
                />
              )}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={16}
              contentContainerStyle={styles.destinationsList}
            />
          </View>

          {/* Your Itineraries Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your Itineraries</Text>
              <Text style={styles.viewAll}>View All</Text>
            </View>
            {userItineraries.map((itinerary) => (
              <ItineraryCard
                key={itinerary.id}
                id={itinerary.id}
                title={itinerary.title}
                destination={itinerary.destination}
                startDate={itinerary.startDate}
                endDate={itinerary.endDate}
                tripDays={itinerary.tripDays}
                onPress={() => {}}
              />
            ))}
          </View>

          {/* Spacing for bottom nav */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: theme.typography.h1.fontSize,
    fontWeight: "700",
    color: theme.primary,
    marginBottom: theme.spacing.xs,
  },
  tagline: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onSurfaceVariant,
    fontWeight: "500",
  },
  profileButton: {
    padding: theme.spacing.lg,
  },
  scrollContent: {
    flexGrow: 1,
  },
  searchContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xxl,
    paddingHorizontal: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: "700",
    color: theme.onSurface,
  },
  viewAll: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.primary,
    fontWeight: "600",
  },
  destinationsList: {
    paddingRight: theme.spacing.lg,
  },
  bottomSpacing: {
    height: theme.spacing.xxl,
  },
});
