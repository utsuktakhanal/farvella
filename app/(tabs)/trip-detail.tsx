import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../../lib/theme";
import { useState } from "react";

interface ItineraryItem {
  day: number;
  activities: string[];
}

export default function TripDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const destination = (params.destination as string) || "Greece";

  const [budget, setBudget] = useState("Rs. 10,000 - Rs. 13,500");
  const [hotels, setHotels] = useState("");
  const [places, setPlaces] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);

  // New state for trip days modal
  const [showDaysModal, setShowDaysModal] = useState(false);
  const [tripDays, setTripDays] = useState("");
  const [isDaysModalVisible, setIsDaysModalVisible] = useState(true);

  const openDaysModal = () => {
    setShowDaysModal(true);
  };

  const closeDaysModal = () => {
    setShowDaysModal(false);
  };

  const handleDaysSubmit = () => {
    if (!tripDays.trim() || isNaN(Number(tripDays)) || Number(tripDays) <= 0) {
      Alert.alert("Invalid Input", "Please enter a valid number of days.");
      return;
    }
    closeDaysModal();
    generateItinerary(parseInt(tripDays));
  };

  const generateItinerary = async (days: number) => {
    setIsGenerating(true);
    try {
      const response = await fetch("https://api.a0.dev/ai/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Create a ${days}-day detailed itinerary for ${destination}. Format as JSON with array of days, each with day number and array of activities. Be specific with times and locations. Keep activities concise.`,
            },
          ],
          schema: {
            type: "object",
            properties: {
              itinerary: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    day: { type: "number" },
                    activities: {
                      type: "array",
                      items: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        }),
      });

      const data = await response.json();
      if (data.schema_data?.itinerary) {
        setItinerary(data.schema_data.itinerary);
        Alert.alert(
          "✨ Success",
          `Your ${days}-day ${destination} itinerary has been generated!`
        );
      }
    } catch (error) {
      Alert.alert("Error", "Failed to generate itinerary. Please try again.");
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Update budget calculation based on days
  const calculateBudget = () => {
    if (tripDays && !isNaN(Number(tripDays))) {
      const days = parseInt(tripDays);
      const basePerDay = 2000; // Rs. 2000 per day base
      const minBudget = basePerDay * days;
      const maxBudget = minBudget * 1.35; // 35% higher for luxury options
      return `Rs. ${minBudget.toLocaleString()} - Rs. ${maxBudget.toLocaleString()}`;
    }
    return "Rs. 10,000 - Rs. 13,500";
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialIcons
              name="arrow-back"
              size={24}
              color={theme.onSurface}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{destination}</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Trip Duration Info */}
        {tripDays && (
          <View style={styles.durationBadge}>
            <MaterialIcons
              name="calendar-today"
              size={16}
              color={theme.primary}
            />
            <Text style={styles.durationText}>{tripDays} days trip</Text>
          </View>
        )}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Trip Information Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trip Details</Text>

            {/* Budget Card */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <MaterialIcons
                  name="attach-money"
                  size={20}
                  color={theme.primary}
                />
                <Text style={styles.cardTitle}>Budget</Text>
              </View>
              <Text style={styles.cardValue}>{calculateBudget()}</Text>
              <Text style={styles.cardDescription}>
                Estimated per person for {tripDays || "5"} days
              </Text>
            </View>

            {/* Hotels Card */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="hotel" size={20} color={theme.primary} />
                <Text style={styles.cardTitle}>Hotels</Text>
              </View>
              <Text style={styles.cardValue}>4-5 Star Properties</Text>
              <Text style={styles.cardDescription}>
                Luxury accommodations with great reviews
              </Text>
              <Text style={styles.hotelList}>• Luxury Beach Resorts</Text>
              <Text style={styles.hotelList}>• Boutique Hotels in Town</Text>
              <Text style={styles.hotelList}>• Traditional Homes</Text>
            </View>

            {/* Places to Visit Card */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="place" size={20} color={theme.primary} />
                <Text style={styles.cardTitle}>Places to Visit</Text>
              </View>
              <Text style={styles.placesList}>⛪ Historical Sites</Text>
              <Text style={styles.placesList}>🏖️ Beautiful Lakes</Text>
              <Text style={styles.placesList}>
                🏔️ Mountains & Hiking Trails
              </Text>
              <Text style={styles.placesList}>
                🍽️ Local Markets & Food Experience
              </Text>
              <Text style={styles.placesList}>
                🌅 Scenic Viewpoints & Sunsets
              </Text>
            </View>
          </View>

          {/* Generated Itinerary Section */}
          {itinerary.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Your {tripDays}-Day Itinerary
              </Text>
              {itinerary.map((day) => (
                <View key={day.day} style={styles.dayCard}>
                  <Text style={styles.dayTitle}>Day {day.day}</Text>
                  {day.activities.map((activity, idx) => (
                    <View key={idx} style={styles.activityRow}>
                      <Text style={styles.activityBullet}>•</Text>
                      <Text style={styles.activity}>{activity}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          )}

          {/* Spacing */}
          <View style={styles.bottomSpacing} />
        </ScrollView>

        {/* Auto Generate Button - Fixed at Bottom */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.generateButton,
              isGenerating && styles.generateButtonDisabled,
            ]}
            onPress={openDaysModal}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <>
                <MaterialIcons
                  name="auto-awesome"
                  size={20}
                  color={theme.onPrimary}
                />
                <Text style={styles.generateButtonText}>
                  {itinerary.length > 0
                    ? "Regenerate Itinerary"
                    : "Auto Generate Itinerary"}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Trip Days Modal */}
      <Modal
        visible={showDaysModal}
        transparent={true}
        animationType="slide"
        onRequestClose={closeDaysModal}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalContainer}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Trip Duration</Text>
              <Text style={styles.modalDescription}>
                How many days will you be staying in {destination}?
              </Text>

              <View style={styles.inputContainer}>
                <MaterialIcons
                  name="calendar-today"
                  size={24}
                  color={theme.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter number of days"
                  keyboardType="numeric"
                  value={tripDays}
                  onChangeText={setTripDays}
                  autoFocus
                  placeholderTextColor={theme.onSurfaceVariant}
                />
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={closeDaysModal}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.submitButton]}
                  onPress={handleDaysSubmit}
                >
                  <MaterialIcons
                    name="arrow-forward"
                    size={20}
                    color={theme.onPrimary}
                  />
                  <Text style={styles.submitButtonText}>
                    Generate Itinerary
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Initial Modal that shows automatically */}
      <Modal
        visible={isDaysModalVisible && itinerary.length === 0}
        transparent={true}
        animationType="slide"
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalContainer}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.welcomeIcon}>
                <MaterialIcons
                  name="location-on"
                  size={48}
                  color={theme.primary}
                />
              </View>
              <Text style={styles.modalTitle}>
                Welcome to {destination}! ✈️
              </Text>
              <Text style={styles.modalDescription}>
                Lets create your perfect itinerary. First, tell us how many days
                you will be visiting.
              </Text>

              <View style={styles.inputContainer}>
                <MaterialIcons
                  name="calendar-today"
                  size={24}
                  color={theme.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter number of days"
                  keyboardType="numeric"
                  value={tripDays}
                  onChangeText={setTripDays}
                  autoFocus
                  placeholderTextColor={theme.onSurfaceVariant}
                />
              </View>

              <View style={styles.exampleContainer}>
                <Text style={styles.exampleTitle}>Examples:</Text>
                <View style={styles.exampleChips}>
                  <TouchableOpacity
                    style={styles.exampleChip}
                    onPress={() => setTripDays("3")}
                  >
                    <Text style={styles.exampleChipText}>3 days (Weekend)</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.exampleChip}
                    onPress={() => setTripDays("5")}
                  >
                    <Text style={styles.exampleChipText}>
                      5 days (Standard)
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.exampleChip}
                    onPress={() => setTripDays("7")}
                  >
                    <Text style={styles.exampleChipText}>7 days (Week)</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsDaysModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Skip for now</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.submitButton]}
                  onPress={handleDaysSubmit}
                  disabled={!tripDays.trim()}
                >
                  <MaterialIcons
                    name="auto-awesome"
                    size={20}
                    color={theme.onPrimary}
                  />
                  <Text style={styles.submitButtonText}>Create Itinerary</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.outline,
  },
  headerTitle: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: "700",
    color: theme.onSurface,
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.surfaceVariant,
    marginHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignSelf: "flex-start",
  },
  durationText: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: "600",
    color: theme.primary,
    marginLeft: theme.spacing.sm,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
  section: {
    marginBottom: theme.spacing.xxl,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: "700",
    color: theme.onSurface,
    marginBottom: theme.spacing.lg,
  },
  infoCard: {
    backgroundColor: theme.surfaceVariant,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: theme.primary,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: "600",
    color: theme.onSurface,
    marginLeft: theme.spacing.sm,
  },
  cardValue: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: "700",
    color: theme.primary,
    marginBottom: theme.spacing.sm,
  },
  cardDescription: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onSurfaceVariant,
    marginBottom: theme.spacing.md,
  },
  hotelList: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onSurface,
    marginBottom: theme.spacing.sm,
    marginLeft: theme.spacing.md,
  },
  placesList: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onSurface,
    marginBottom: theme.spacing.sm,
    lineHeight: 24,
  },
  dayCard: {
    backgroundColor: theme.surfaceVariant,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: theme.primary,
  },
  dayTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: "700",
    color: theme.primary,
    marginBottom: theme.spacing.md,
  },
  activityRow: {
    flexDirection: "row",
    marginBottom: theme.spacing.sm,
  },
  activityBullet: {
    color: theme.primary,
    fontWeight: "bold",
    marginRight: theme.spacing.md,
    fontSize: theme.typography.body.fontSize,
  },
  activity: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onSurface,
    flex: 1,
    lineHeight: 20,
  },
  bottomSpacing: {
    height: theme.spacing.xxl,
  },
  buttonContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.outline,
    backgroundColor: theme.surface,
  },
  generateButton: {
    backgroundColor: theme.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.md,
    ...theme.shadow.medium,
  },
  generateButtonDisabled: {
    opacity: 0.7,
  },
  generateButtonText: {
    color: theme.onPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: "700",
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.lg,
  },
  modalContent: {
    backgroundColor: theme.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl,
    width: "100%",
    maxWidth: 400,
    ...theme.shadow.medium,
  },
  welcomeIcon: {
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  modalTitle: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: "700",
    color: theme.onSurface,
    textAlign: "center",
    marginBottom: theme.spacing.md,
  },
  modalDescription: {
    fontSize: theme.typography.body.fontSize,
    color: theme.onSurfaceVariant,
    textAlign: "center",
    marginBottom: theme.spacing.xl,
    lineHeight: 24,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.surfaceVariant,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  inputIcon: {
    marginRight: theme.spacing.md,
  },
  input: {
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    color: theme.onSurface,
  },
  exampleContainer: {
    marginBottom: theme.spacing.xl,
  },
  exampleTitle: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: "600",
    color: theme.onSurfaceVariant,
    marginBottom: theme.spacing.sm,
  },
  exampleChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  exampleChip: {
    backgroundColor: theme.surfaceVariant,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  exampleChipText: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onSurface,
  },
  modalButtons: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  cancelButton: {
    backgroundColor: theme.surfaceVariant,
  },
  cancelButtonText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: "600",
    color: theme.onSurface,
  },
  submitButton: {
    backgroundColor: theme.primary,
  },
  submitButtonText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: "700",
    color: theme.onPrimary,
  },
});
