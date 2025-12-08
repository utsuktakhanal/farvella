import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  Pressable,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { theme } from "../lib/theme";

interface DestinationCardProps {
  id: string;
  title: string;
  location: string;
  image: any; // <-- changed to any (supports require())
  rating?: number;
  onPress?: () => void;
}

export default function DestinationCard({
  title,
  location,
  image,
  rating,
  onPress,
}: DestinationCardProps) {
  const cardWidth = Dimensions.get("window").width * 0.7;

  // Detect if image is local require() or URI
  const imageSource = typeof image === "string" ? { uri: image } : image;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Image
        source={imageSource}
        style={[styles.image, { width: cardWidth }]}
      />

      <View style={styles.overlay} />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>

        <View style={styles.locationRow}>
          <Feather name="map-pin" size={14} color={theme.onPrimary} />
          <Text style={styles.location} numberOfLines={1}>
            {location}
          </Text>
        </View>

        {rating && (
          <View style={styles.ratingRow}>
            <Feather name="star" size={14} color="#FFD700" />
            <Text style={styles.rating}>{rating.toFixed(1)}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    overflow: "hidden",
    ...theme.shadow.medium,
  },
  pressed: {
    opacity: 0.8,
  },
  image: {
    height: 200,
    backgroundColor: theme.surfaceVariant,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  content: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: "700",
    color: theme.onPrimary,
    marginBottom: theme.spacing.sm,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  location: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onPrimary,
    marginLeft: theme.spacing.xs,
    flex: 1,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.onPrimary,
    fontWeight: "600",
    marginLeft: theme.spacing.xs,
  },
});
