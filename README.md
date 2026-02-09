# react-native-audio-api bug reproductions

Minimal reproduction cases for bugs in [react-native-audio-api](https://github.com/software-mansion/react-native-audio-api).

## Setup

```bash
npm install
npm run ios    # or npm run android
```

## Reproductions

### 1. Signal path test

[Issue #933](https://github.com/software-mansion/react-native-audio-api/issues/933)

Tests parallel audio routing (wet/dry signal splitting). Demonstrates that splitting a signal to two destinations produces silence.

```
sample → wet gain → highpass filter → output
       ↘ dry gain ──────────────────↗
```

### 2. BiquadFilterNode.getFrequencyResponse crash

Calling `BiquadFilterNode.getFrequencyResponse()` during a React re-render causes an intermittent Hermes fatal error (SIGABRT on the JS thread). The crash occurs ~75% of the time on re-render.

**Steps to reproduce:**
1. Open the "BiquadFilterNode.getFrequencyResponse crash" repro
2. Press "Toggle state" to trigger a re-render
3. The app crashes

**Crash signature:**
```
Thread: com.facebook.react.runtime.JavaScript
Signal: SIGABRT
hermes::hermes_fatal -> llvh::report_fatal_error
```

## Environment

- React Native 0.81.5
- Expo SDK 54
- react-native-audio-api 0.11.2
- iOS Simulator (iPad A16, iOS 18.5)
