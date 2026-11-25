# Simple Muscle

Simple Muscle is an AI-connected workout tracker for iPhone and Apple Watch created by Vladimir Haltakov and Creafex Lab. It connects the AI assistant a person already uses to structured workout plans, logged sets, and training history.

- Canonical website: https://simplemuscle.ai/
- App Store: https://apps.apple.com/app/id6787905614
- Company: https://creafexlab.com/
- Creator: https://haltakov.com/

## What it does

- The free core tracker works offline and includes more than 400 exercises, workout templates, custom exercises, rest timers, history, weekly summaries, and progress charts.
- It tracks planned and completed sets, reps, weight, duration, rest time, workouts, and sessions.
- The iPhone app provides a Lock Screen Live Activity and Dynamic Island controls during active workouts.
- The Apple Watch app can start saved workouts, adjust weight, reps, or duration, complete sets, and manage rest periods from the wrist.
- Completed workouts can optionally be saved to Apple Health.
- A web dashboard can show workouts and recent completed history.

## Assistant connection

Simple Muscle exposes an OAuth-protected remote MCP server for ChatGPT, Claude, OpenClaw, and other compatible assistants. After explicit authorization, a connected assistant can create and modify planned workout templates and request completed training history for progress analysis. Completed workout history remains read-only to connected assistants.

The web dashboard and MCP connection are available independently of the iOS subscription. The optional iOS plan keeps iPhone data backed up and continuously synchronized with the web dashboard and connected services after its trial. Without sync, newly logged local workouts do not automatically become current remote context.

Simple Muscle does not bundle a proprietary AI coach, sell workout data, or use it for advertising. Connecting an assistant does not upload all data in bulk; requested data is returned to an assistant the user has authorized. That assistant's own privacy and retention rules apply to data it receives.
