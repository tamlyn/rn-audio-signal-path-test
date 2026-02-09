/**
 * Minimal reproduction: BiquadFilterNode.getFrequencyResponse crash
 *
 * The native getFrequencyResponse method causes an intermittent Hermes
 * fatal error (SIGABRT) when called during React re-renders.
 *
 * Steps to reproduce:
 * 1. Render this component
 * 2. Press "Toggle state" to trigger a re-render
 * 3. The app crashes with a Hermes fatal error ~75% of the time
 *
 * Crash signature:
 *   Thread: com.facebook.react.runtime.JavaScript
 *   Signal: SIGABRT
 *   hermes::hermes_fatal -> llvh::report_fatal_error
 */
import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { AudioContext } from "react-native-audio-api";

const audioContext = new AudioContext();
const filter = audioContext.createBiquadFilter();
filter.type = "lowshelf";
filter.frequency.value = 100;
filter.gain.value = 6;

function callGetFrequencyResponse() {
  const frequencies = new Float32Array([100, 1000, 10000]);
  const magResponse = new Float32Array(3);
  const phaseResponse = new Float32Array(3);
  filter.getFrequencyResponse(frequencies, magResponse, phaseResponse);
  return `mag: [${magResponse[0].toFixed(3)}, ${magResponse[1].toFixed(3)}, ${magResponse[2].toFixed(3)}]`;
}

export default function BiquadCrashRepro() {
  const [toggle, setToggle] = useState(false);

  // This call happens during render. It works on the initial render but
  // crashes intermittently (~75%) when the component re-renders.
  const result = callGetFrequencyResponse();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        BiquadFilterNode.getFrequencyResponse crash
      </Text>
      <Text style={styles.description}>
        Pressing the button triggers a re-render which calls
        getFrequencyResponse again. This crashes Hermes ~75% of the time.
      </Text>
      <Text style={styles.result}>Result: {result}</Text>
      <Text style={styles.result}>Toggle: {String(toggle)}</Text>
      <View style={{ height: 20 }} />
      <Button
        title="Toggle state (triggers re-render)"
        onPress={() => setToggle((t) => !t)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  result: {
    fontSize: 14,
    fontFamily: "Courier New",
    marginBottom: 5,
  },
});