# DayWheel

A mobile app that turns a plain-language description of your day into a to-do list, then sorts every task into the seven areas of the **Wheel of Life**: Family, Social, Career, Intellectual, Physical, Spiritual and Financial.

> **Status:** early prototype, iOS first. Not yet ready for release (see [Before shipping](#before-shipping-to-the-app-store)).

## How it works

1. You type what you need to do, however it comes out: *"call mom, pay rent by friday, gym in the morning, read for 30 minutes."*
2. The app sends the text to the DayWheel server.
3. The server asks Claude to split it into discrete tasks and assign each one to a life area, with a priority and, when you gave one, a time of day and estimate.
4. The app shows the tasks grouped by area, with a checkbox on each and a done count per group.
5. Tasks are saved on the device, one list per day. There are no accounts and nothing is synced.

The server exists so the Anthropic API key never ships inside the app.

## Repository layout

```
mobile/   React Native app (TypeScript)
  App.tsx           the single "Today" screen
  src/api.ts        calls the server
  src/storage.ts    per-day task storage (AsyncStorage)
  src/types.ts      shared types, area labels and colors
server/   Node API (TypeScript, Hono)
  src/schema.ts     zod schemas for tasks and requests
  src/parseTasks.ts the Claude call and system prompt
  src/app.ts        HTTP routes
  src/index.ts      starts the server
```

The task types are defined twice: `server/src/schema.ts` (zod) and `mobile/src/types.ts` (plain TypeScript). Keep them in sync when you change either.

## Prerequisites

- macOS with **Xcode** (iOS builds are macOS only) and an iOS Simulator runtime
- **Node.js 20 or later**
- **CocoaPods** and, optionally, Watchman: `brew install cocoapods watchman`
- An **Anthropic API key**

## Setup

```bash
# server
cd server
npm install
cp .env.example .env        # then set ANTHROPIC_API_KEY in .env

# mobile
cd ../mobile
npm install
cd ios && pod install       # a few minutes the first time
```

## Running

Use two terminals.

```bash
# Terminal 1: server, listens on http://localhost:8787
cd server
npm run dev
```

```bash
# Terminal 2: app, starts Metro and opens the iOS Simulator
cd mobile
npm run ios
```

The first native build takes several minutes. After that, edits to the TypeScript reload in about a second. You only rebuild after adding a native library or changing files under `mobile/ios/`.

Check the server on its own:

```bash
curl localhost:8787/health
curl -X POST localhost:8787/v1/tasks/parse \
  -H 'content-type: application/json' \
  -d '{"text":"call mom and pay rent"}'
```

### Server address

The app reaches the server at the address set in [mobile/src/api.ts](mobile/src/api.ts):

| Where the app runs | Address |
|---|---|
| iOS Simulator | `http://localhost:8787` (default) |
| Android emulator | `http://10.0.2.2:8787` (default) |
| Physical iPhone | your Mac's LAN IP, e.g. `http://192.168.1.20:8787` (edit the file) |
| Release build | the deployed server URL (edit the file) |

Android has not been tried yet.

## Server API

### `GET /health`

Returns `{ "ok": true }`.

### `POST /v1/tasks/parse`

Request:

```json
{ "text": "call mom and pay rent by friday" }
```

`text` must be 1 to 2000 characters. Response:

```json
{
  "tasks": [
    {
      "title": "Call mom",
      "area": "family",
      "priority": "medium",
      "timeOfDay": null,
      "estimateMinutes": null
    },
    {
      "title": "Pay rent",
      "area": "financial",
      "priority": "high",
      "timeOfDay": null,
      "estimateMinutes": null
    }
  ]
}
```

| Field | Values |
|---|---|
| `area` | `family`, `social`, `career`, `intellectual`, `physical`, `spiritual`, `financial` |
| `priority` | `high`, `medium`, `low` |
| `timeOfDay` | `morning`, `afternoon`, `evening`, or `null` |
| `estimateMinutes` | a number, or `null` |

Errors are returned as `{ "error": "..." }`:

| Status | Meaning |
|---|---|
| 400 | Body is not valid JSON, or `text` is missing, empty or too long |
| 422 | The model declined to process the request |
| 502 | The Anthropic API returned an error |
| 503 | Rate limited by the Anthropic API |
| 500 | Anything else; check the server log |

### How the parsing works

[server/src/parseTasks.ts](server/src/parseTasks.ts) calls `claude-opus-5` through the official Anthropic SDK, at low effort, with structured output so the response always matches the schema. Refused requests fall back to another model server-side. The system prompt defines each wheel area and the rules for splitting and ordering tasks. Tune the prompt there if tasks land in the wrong area.

## Development

```bash
cd mobile && npm test          # jest
cd mobile && npx tsc --noEmit  # typecheck
cd mobile && npm run lint
cd server && npm run typecheck
```

## Limitations

- No wheel graphic yet; areas are shown as grouped lists.
- Tasks can't be edited or deleted.
- The server doesn't know today's date, so words like "tomorrow" aren't handled.
- Data lives only on the device and is lost if the app is deleted.
- Not tested end to end on Android.

## Before shipping to the App Store

- **Protect the server.** Today anyone who finds its URL can spend your API credits. Add rate limiting and an app-attestation or auth check, and host it at a real URL.
- **Confirm the app identity.** The bundle identifier is `com.somya.daywheel` (also the Android package name) and the working name is DayWheel. Settle both before registering the app with Apple; the bundle ID can't be changed afterwards.
- **Privacy.** Provide a privacy policy, and disclose that what users type is sent to a third-party AI service. Check Apple's current App Review Guidelines for the exact requirements.
- **Housekeeping.** Add an app icon (the icon set in `mobile/ios/DayWheel/Images.xcassets` is empty), configure signing in Xcode, and remove the empty `NSLocationWhenInUseUsageDescription` from `mobile/ios/DayWheel/Info.plist`, since the app doesn't use location.
