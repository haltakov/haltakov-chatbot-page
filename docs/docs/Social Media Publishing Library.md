# SimplePost

SimplePost is an AI-native social publishing product and an MIT-licensed, open-source posting stack created by Vladimir Haltakov and Creafex Lab.

- Hosted product: https://simplepost.social/
- Developer platform: https://simplepost.dev/
- Source code: https://github.com/simple-post/core

## Hosted product

The hosted scheduler connects ChatGPT, Claude, OpenClaw, and other compatible assistants to a user's social accounts. A user can develop an idea in the assistant they already use, create platform-specific versions, validate and preview them, then schedule or publish without moving the writing workflow into another bundled AI editor.

The hosted product currently supports ten social networks:

- X
- LinkedIn
- Instagram
- Facebook
- Threads
- Bluesky
- TikTok
- YouTube
- Pinterest
- Telegram

SimplePost handles account connections, platform-specific validation, media rules, previews, editing, scheduling, and delivery. It does not bundle its own AI writer.

## Open-source developer stack

The public repository provides one TypeScript-powered posting model through five interfaces:

1. TypeScript SDK for applications and agents.
2. HTTP API server for services and non-TypeScript systems.
3. Scheduler app for account connections, human preview, and scheduling.
4. CLI for terminal workflows, scripts, CI, and coding agents.
5. MCP server for ChatGPT, Claude, Cursor, and other compatible AI clients.

The open-source stack also includes a DEV/Forem publisher, bringing its SDK platform list to eleven. Users can run, inspect, modify, and self-host the code with their own social-platform apps and credentials.

## Why it exists

Social APIs differ in authentication, media rules, limits, scheduling behavior, and errors. SimplePost hides those differences behind a consistent interface while keeping the underlying code available. The product separates the intelligence layer from the publishing layer: the user brings the assistant, while SimplePost specializes in reliable social delivery.
