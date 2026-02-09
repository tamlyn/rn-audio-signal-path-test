import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import SignalPathTest from "./SignalPathTest";
import BiquadCrashRepro from "./BiquadCrashRepro";

type Screen = "menu" | "signal-path" | "biquad-crash";

export default function App() {
  const [screen, setScreen] = useState<Screen>("menu");

  if (screen === "signal-path") {
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.backBar}>
          <Button title="← Back" onPress={() => setScreen("menu")} />
        </View>
        <SignalPathTest />
      </View>
    );
  }

  if (screen === "biquad-crash") {
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.backBar}>
          <Button title="← Back" onPress={() => setScreen("menu")} />
        </View>
        <BiquadCrashRepro />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>react-native-audio-api bug repros</Text>

      <View style={styles.item}>
        <Text style={styles.itemTitle}>Signal path test</Text>
        <Text style={styles.itemDescription}>
          Tests parallel audio routing (wet/dry split). Demonstrates that
          splitting a signal to two destinations produces silence.
        </Text>
        <Button
          title="Open"
          onPress={() => setScreen("signal-path")}
        />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemTitle}>
          BiquadFilterNode.getFrequencyResponse crash
        </Text>
        <Text style={styles.itemDescription}>
          Calling getFrequencyResponse during a React re-render causes an
          intermittent Hermes fatal error (SIGABRT).
        </Text>
        <Button
          title="Open"
          onPress={() => setScreen("biquad-crash")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
    gap: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  item: {
    padding: 15,
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    gap: 10,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  itemDescription: {
    fontSize: 14,
    color: "#666",
  },
  backBar: {
    paddingTop: 50,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
    alignItems: "flex-start",
  },
});