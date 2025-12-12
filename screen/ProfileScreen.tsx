// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Image,
// } from "react-native";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useNavigation } from "@react-navigation/native";
// import { useRouter } from "expo-router";
// import { MaterialIcons, Feather } from "@expo/vector-icons";
// import { theme } from "../lib/theme";

// interface ProfileScreenProps {
//   navigation?: any;
// }

// export default function ProfileScreen({ navigation }: ProfileScreenProps) {
//   const insets = useSafeAreaInsets();
//   const router = useRouter();

//   // Mock user data
//   const user = {
//     name: "Sarah Johnson",
//     email: "sarah.johnson@email.com",
//     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
//     totalTrips: 12,
//     countriesVisited: 8,
//     memberSince: "January 2023",
//   };

//   const handleHelpTicket = () => {
//     router.push("./HelpTicketScreen");
//   };

//   interface ProfileSectionProps {
//     icon: string;
//     iconColor: string;
//     title: string;
//     subtitle?: string;
//     onPress: () => void;
//     isDestructive?: boolean;
//   }

//   const ProfileSection = ({
//     icon,
//     iconColor,
//     title,
//     subtitle,
//     onPress,
//     isDestructive = false,
//   }: ProfileSectionProps) => (
//     <TouchableOpacity
//       style={styles.profileOption}
//       onPress={onPress}
//       activeOpacity={0.7}
//     >
//       <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
//         <MaterialIcons name={icon as any} size={22} color={theme.onPrimary} />
//       </View>
//       <View style={styles.optionContent}>
//         <Text
//           style={[styles.optionTitle, isDestructive && { color: theme.error }]}
//         >
//           {title}
//         </Text>
//         {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
//       </View>
//       <Feather
//         name="chevron-right"
//         size={20}
//         color={isDestructive ? theme.error : theme.outline}
//       />
//     </TouchableOpacity>
//   );

//   return (
//     <View style={[styles.container, { paddingTop: insets.top }]}>
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         {/* Header with Back Button */}
//         <View style={styles.header}>
//           <TouchableOpacity
//             style={styles.backButton}
//             onPress={() => router.back()}
//           >
//             <MaterialIcons
//               name="arrow-back"
//               size={24}
//               color={theme.onSurface}
//             />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Profile</Text>
//           <View style={{ width: 40 }} />
//         </View>

//         {/* User Card */}
//         <View style={styles.userCard}>
//           <Image source={{ uri: user.avatar }} style={styles.avatar} />
//           <Text style={styles.userName}>{user.name}</Text>
//           <Text style={styles.userEmail}>{user.email}</Text>
//           <Text
//             style={styles.memberSince}
//           >{`Member since ${user.memberSince}`}</Text>
//         </View>

//         {/* Stats */}
//         <View style={styles.statsContainer}>
//           <View style={styles.statBox}>
//             <Text style={styles.statNumber}>{user.totalTrips}</Text>
//             <Text style={styles.statLabel}>Total Trips</Text>
//           </View>
//           <View style={[styles.statBox, styles.statBoxBorder]}>
//             <Text style={styles.statNumber}>{user.countriesVisited}</Text>
//             <Text style={styles.statLabel}>Countries</Text>
//           </View>
//         </View>

//         {/* Help Ticket Button - PROMINENT */}
//         <TouchableOpacity
//           style={styles.helpButton}
//           onPress={handleHelpTicket}
//           activeOpacity={0.85}
//         >
//           <MaterialIcons
//             name="help"
//             size={24}
//             color={theme.onPrimary}
//             style={styles.helpButtonIcon}
//           />
//           <View>
//             <Text style={styles.helpButtonTitle}>Help & Support</Text>
//             <Text style={styles.helpButtonSubtitle}>
//               Submit a ticket or view FAQ
//             </Text>
//           </View>
//           <Feather name="arrow-right" size={20} color={theme.onPrimary} />
//         </TouchableOpacity>

//         {/* Account Settings Section */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Account</Text>
//           <ProfileSection
//             icon="edit"
//             iconColor={theme.primary}
//             title="Edit Profile"
//             subtitle="Update your personal information"
//             onPress={() => {}}
//           />
//           <ProfileSection
//             icon="notifications"
//             iconColor="#FFB366"
//             title="Notifications"
//             subtitle="Manage your notification preferences"
//             onPress={() => {}}
//           />
//           <ProfileSection
//             icon="lock"
//             iconColor="#66BB6A"
//             title="Password & Security"
//             subtitle="Change password and security settings"
//             onPress={() => {}}
//           />
//         </View>

//         {/* Preferences Section */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Preferences</Text>
//           <ProfileSection
//             icon="language"
//             iconColor="#42A5F5"
//             title="Language"
//             subtitle="English"
//             onPress={() => {}}
//           />
//           <ProfileSection
//             icon="palette"
//             iconColor="#AB47BC"
//             title="Theme"
//             subtitle="Light Mode"
//             onPress={() => {}}
//           />
//         </View>

//         {/* About Section */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>About</Text>
//           <ProfileSection
//             icon="info"
//             iconColor="#FFA726"
//             title="About Farvella"
//             subtitle="Version 1.0.0"
//             onPress={() => {}}
//           />
//           <ProfileSection
//             icon="description"
//             iconColor="#26A69A"
//             title="Terms of Service"
//             onPress={() => {}}
//           />
//         </View>

//         {/* Logout */}
//         <View style={styles.section}>
//           <ProfileSection
//             icon="logout"
//             iconColor={theme.error}
//             title="Logout"
//             isDestructive={true}
//             onPress={() => {}}
//           />
//         </View>

//         {/* Footer Spacing */}
//         <View style={{ height: 40 }} />
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: theme.surface,
//   },
//   scrollContent: {
//     paddingBottom: 100,
//   },
//   header: {
//     paddingHorizontal: theme.spacing.lg,
//     paddingVertical: theme.spacing.md,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   headerTitle: {
//     fontSize: 32,
//     fontWeight: "700",
//     color: theme.onSurface,
//     letterSpacing: -0.5,
//   },
//   backButton: {
//     padding: 8,
//   },
//   userCard: {
//     marginHorizontal: theme.spacing.lg,
//     marginBottom: theme.spacing.lg,
//     paddingVertical: theme.spacing.xl,
//     paddingHorizontal: theme.spacing.lg,
//     backgroundColor: theme.surface,
//     borderRadius: theme.borderRadius.lg,
//     alignItems: "center",
//     ...theme.shadow.soft,
//   },
//   avatar: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     marginBottom: theme.spacing.md,
//     backgroundColor: theme.surfaceVariant,
//   },
//   userName: {
//     fontSize: 24,
//     fontWeight: "600",
//     color: theme.onSurface,
//     marginBottom: 4,
//   },
//   userEmail: {
//     fontSize: 14,
//     color: theme.outline,
//     marginBottom: theme.spacing.sm,
//   },
//   memberSince: {
//     fontSize: 12,
//     color: theme.outline,
//     fontStyle: "italic",
//   },
//   statsContainer: {
//     flexDirection: "row",
//     marginHorizontal: theme.spacing.lg,
//     marginBottom: theme.spacing.lg,
//     gap: theme.spacing.md,
//   },
//   statBox: {
//     flex: 1,
//     paddingVertical: theme.spacing.md,
//     paddingHorizontal: theme.spacing.lg,
//     backgroundColor: theme.surface,
//     borderRadius: theme.borderRadius.md,
//     alignItems: "center",
//     ...theme.shadow.soft,
//   },
//   statBoxBorder: {
//     borderLeftWidth: 1,
//     borderLeftColor: theme.surfaceVariant,
//   },
//   statNumber: {
//     fontSize: 24,
//     fontWeight: "700",
//     color: theme.primary,
//     marginBottom: 4,
//   },
//   statLabel: {
//     fontSize: 12,
//     color: theme.outline,
//     fontWeight: "500",
//   },
//   helpButton: {
//     marginHorizontal: theme.spacing.lg,
//     marginBottom: theme.spacing.lg,
//     paddingVertical: theme.spacing.md,
//     paddingHorizontal: theme.spacing.lg,
//     backgroundColor: theme.primary,
//     borderRadius: theme.borderRadius.lg,
//     flexDirection: "row",
//     alignItems: "center",
//     gap: theme.spacing.md,
//     ...theme.shadow.medium,
//   },
//   helpButtonIcon: {
//     marginRight: 4,
//   },
//   helpButtonTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: theme.onPrimary,
//     marginBottom: 2,
//   },
//   helpButtonSubtitle: {
//     fontSize: 12,
//     color: theme.onPrimary,
//     opacity: 0.9,
//   },
//   section: {
//     marginTop: theme.spacing.lg,
//     marginHorizontal: theme.spacing.lg,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: theme.outline,
//     marginBottom: theme.spacing.md,
//     textTransform: "uppercase",
//     letterSpacing: 0.5,
//   },
//   profileOption: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: theme.spacing.md,
//     paddingHorizontal: theme.spacing.lg,
//     backgroundColor: theme.surface,
//     borderRadius: theme.borderRadius.md,
//     marginBottom: theme.spacing.sm,
//     gap: theme.spacing.md,
//     ...theme.shadow.soft,
//   },
//   iconContainer: {
//     width: 44,
//     height: 44,
//     borderRadius: theme.borderRadius.md,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   optionContent: {
//     flex: 1,
//   },
//   optionTitle: {
//     fontSize: 16,
//     fontWeight: "500",
//     color: theme.onSurface,
//   },
//   optionSubtitle: {
//     fontSize: 12,
//     color: theme.outline,
//     marginTop: 2,
//   },
// });
