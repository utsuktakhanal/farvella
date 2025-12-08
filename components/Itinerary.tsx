import { View, Text, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { theme } from "../lib/theme";

interface ItineraryCardProps {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  tripDays: number;
  onPress?: () => void;
}

export default function ItineraryCard({
  title,
  destination,
  startDate,
  endDate,
  tripDays,
  onPress,
}: ItineraryCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.leftBar} />
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.destinationRow}>
          <Feather name="map-pin" size={14} color={theme.primary} />
          <Text style={styles.destination}>{destination}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.dateRow}>
            <Feather name="calendar" size={14} color={theme.onSurfaceVariant} />
            <Text style={styles.dateText}>
              {startDate} • {endDate}
            </Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{tripDays} days</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: theme.surface,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    overflow: "hidden",
    ...theme.shadow.soft,
  },
  pressed: {
    opacity: 0.7,
  },
  leftBar: {
    width: 4,
    backgroundColor: theme.primary,
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: "700",
    color: theme.onSurface,
    marginBottom: theme.spacing.sm,
  },
  destinationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  destination: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.primary,
    fontWeight: "600",
    marginLeft: theme.spacing.xs,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  dateText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.onSurfaceVariant,
    marginLeft: theme.spacing.xs,
  },
  badge: {
    backgroundColor: theme.surfaceVariant,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    marginLeft: theme.spacing.md,
  },
  badgeText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.onSurfaceVariant,
    fontWeight: "600",
  },
});
