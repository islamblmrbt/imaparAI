import { Feather } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Atmospherics (Glows) */}
      <View style={[styles.glow, styles.glowTopLeft]} />
      <View style={[styles.glow, styles.glowBottomRight]} />

      <View style={styles.content}>
        {/* Central Icon / Graphic */}
        <View style={styles.iconContainer}>
          <Feather name="cpu" size={56} color="#a855f7" />
        </View>

        {/* Glassmorphism Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>EARLY ACCESS</Text>
        </View>

        {/* Typography */}
        <Text style={styles.mainHeading}>AI ACADEMY</Text>
        <Text style={styles.subheading}>
          Master Artificial Intelligence through interactive, gamified learning.
        </Text>

        {/* Primary Button */}
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>START JOURNEY</Text>
            <Feather name="arrow-right" size={20} color="#fff" style={styles.buttonIcon} />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0c15", // Main Background
    alignItems: "center",
    justifyContent: "center",
  },
  glow: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
  },
  glowTopLeft: {
    top: -50,
    left: -100,
    backgroundColor: "#a855f72a", // Primary Purple ~16% opacity
  },
  glowBottomRight: {
    bottom: -100,
    right: -50,
    backgroundColor: "#38bdf82a", // Skill Cyan ~16% opacity
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 32,
    width: "100%",
    zIndex: 1,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#111827", // Card / Surface Low
    borderWidth: 1,
    borderColor: "#1e293b", // Element / Rim
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#a855f7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  badge: {
    backgroundColor: "#10b98133", // Success Emerald ~20% opacity
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#10b98144",
  },
  badgeText: {
    color: "#10b981", // Success Emerald
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 2,
  },
  mainHeading: {
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 1,
    color: "#fff",
    textAlign: "center",
    marginBottom: 16,
  },
  subheading: {
    fontSize: 16,
    color: "#94a3b8",
    fontWeight: "400",
    textAlign: "center",
    marginBottom: 48,
    lineHeight: 24,
  },
  primaryButton: {
    backgroundColor: "#a855f7", // Primary Purple
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 32, // High-Fidelity Cards radius
    shadowColor: "#a855f7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4, // Active element shadow
    shadowRadius: 20,
    elevation: 8,
    width: "100%",
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  buttonIcon: {
    marginLeft: 8,
  },
});
