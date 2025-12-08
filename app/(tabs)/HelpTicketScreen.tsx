import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../../lib/theme";
import FormInput from "../../components/FormInput";
import { writeTicketData } from "../../scripts/script.js";
interface HelpTicketScreenProps {
  navigation?: any;
}

export default function HelpTicketScreen({
  navigation,
}: HelpTicketScreenProps) {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("general");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const router = useRouter();

  const categories = [
    { label: "General", value: "general" },
    { label: "Bug Report", value: "bug" },
    { label: "Account Issue", value: "account" },
    { label: "Payment", value: "payment" },
    { label: "Feature Request", value: "feature" },
    { label: "Other", value: "other" },
  ];

  const selectedCategoryLabel =
    categories.find((c) => c.value === category)?.label || "Select Category";

  const handleSubmit = async () => {
    if (!subject.trim() || !description.trim() || !email.trim()) {
      Alert.alert("Missing Information", "Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const ticketId = Date.now().toString();
      writeTicketData(ticketId, subject, category, email, description);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      Alert.alert(
        "Ticket Submitted",
        `Your ticket ID is ${ticketId}.\nThank you! We've received your support request. Our team will get back to you at ${email} within 24 hours.`,
        [
          {
            text: "Go Back",
            onPress: () => router.back(),
          },
        ]
      );

      setSubject("");
      setCategory("general");
      setDescription("");
      setEmail("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <MaterialIcons name="arrow-back" size={24} color={theme.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Submit a Ticket</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.card}>
          <Text style={styles.description}></Text>

          <FormInput
            label="Subject *"
            placeholder="Brief description of your issue"
            value={subject}
            onChangeText={setSubject}
          />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Category *</Text>
            <TouchableOpacity
              style={styles.categoryButton}
              onPress={() => setShowCategoryPicker(true)}
            >
              <Text style={styles.categoryButtonText}>
                {selectedCategoryLabel}
              </Text>
              <MaterialIcons
                name="expand-more"
                size={20}
                color={theme.onSurfaceVariant}
              />
            </TouchableOpacity>
          </View>

          <FormInput
            label="Email *"
            placeholder="your@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <FormInput
            label="Description *"
            placeholder="Please provide details about your issue..."
            value={description}
            onChangeText={setDescription}
            multiline={true}
            numberOfLines={5}
          />

          <TouchableOpacity
            style={[
              styles.submitButton,
              isSubmitting && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.submitButtonText}>
              {isSubmitting ? "Submitting..." : "Submit Ticket"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={showCategoryPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCategoryPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Category</Text>
              <TouchableOpacity onPress={() => setShowCategoryPicker(false)}>
                <MaterialIcons name="close" size={24} color={theme.onSurface} />
              </TouchableOpacity>
            </View>

            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.value}
                style={[
                  styles.categoryOption,
                  category === cat.value && styles.categoryOptionSelected,
                ]}
                onPress={() => {
                  setCategory(cat.value);
                  setShowCategoryPicker(false);
                }}
              >
                <Text
                  style={[
                    styles.categoryOptionText,
                    category === cat.value && styles.categoryOptionTextSelected,
                  ]}
                >
                  {cat.label}
                </Text>
                {category === cat.value && (
                  <MaterialIcons name="check" size={20} color={theme.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.surfaceVariant,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.outline,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: "700",
    color: theme.onSurface,
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  card: {
    backgroundColor: theme.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    ...theme.shadow.soft,
  },
  description: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onSurfaceVariant,
    marginBottom: theme.spacing.xl,
    lineHeight: 20,
  },
  formGroup: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: "600",
    color: theme.onSurface,
    marginBottom: theme.spacing.xs,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: theme.outline,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.surface,
  },
  categoryButtonText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.onSurface,
    flex: 1,
  },
  submitButton: {
    backgroundColor: theme.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: "center",
    marginTop: theme.spacing.lg,
    ...theme.shadow.soft,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: theme.onPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: theme.surface,
    borderTopLeftRadius: theme.borderRadius.lg,
    borderTopRightRadius: theme.borderRadius.lg,
    paddingBottom: theme.spacing.xl,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.outline,
  },
  modalTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: "700",
    color: theme.onSurface,
  },
  categoryOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.outline,
  },
  categoryOptionSelected: {
    backgroundColor: theme.surfaceVariant,
  },
  categoryOptionText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.onSurface,
  },
  categoryOptionTextSelected: {
    fontWeight: "600",
    color: theme.primary,
  },
});
