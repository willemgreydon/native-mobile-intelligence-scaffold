import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const BACKGROUND = "#0a0a0b";
const CARD = "#111118";
const FOREGROUND = "#f2f2f3";
const MUTED = "#71717a";
const BORDER = "#1e1e26";

export default function HomeScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "{{PROJECT_DISPLAY_NAME}}" }} />
      <SafeAreaView style={styles.safe} edges={["bottom"]}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          <Text style={styles.heading}>{{PROJECT_DISPLAY_NAME}}</Text>
          <Text style={styles.description}>
            Replace this screen with your app home. Built from the Native Mobile Intelligence Scaffold.
          </Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Ready to build</Text>
            <Text style={styles.cardText}>
              Run pnpm ios or pnpm android to open on simulator.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BACKGROUND },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 16 },
  heading: { fontSize: 30, fontWeight: "700", color: FOREGROUND, letterSpacing: -0.5 },
  description: { fontSize: 15, color: MUTED, lineHeight: 24 },
  card: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  cardTitle: { fontSize: 17, fontWeight: "600", color: FOREGROUND },
  cardText: { fontSize: 13, color: MUTED, lineHeight: 20 },
});
