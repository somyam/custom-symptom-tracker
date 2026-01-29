# Symptom Tracker App

A flexible React Native mobile application for tracking health symptoms. Users can create custom symptom trackers (e.g., eczema, headaches, migraines) and log entries with photos, severity ratings (1-10), and text notes.

## Features

- **Custom Symptom Creation**: Create any symptom tracker you want (eczema, headaches, back pain, etc.)
- **Photo Tracking**: Capture photos with camera or upload from gallery
- **Severity Rating**: Rate symptoms on a 1-10 scale
- **Text Notes**: Add detailed notes about triggers, medications, observations
- **Timeline View**: See all your symptom entries in chronological order
- **Local Storage**: All data stored securely on your device using AsyncStorage

## Screenshots

### Home Screen
List all your custom symptom trackers and quickly access the timeline.

### Log Entry Screen
- Take or upload photos
- Rate severity/frequency (1-10)
- Add detailed text notes

### Timeline Screen
View all entries across all symptoms in chronological order with photos, ratings, and notes.

## Tech Stack

- **React Native 0.83.1**
- **TypeScript**
- **React Navigation** - Navigation between screens
- **AsyncStorage** - Local data persistence
- **react-native-image-picker** - Camera and photo library access

## Prerequisites

Before running this app, make sure you have the following installed:

- Node.js (v18 or higher)
- npm or yarn
- Xcode (for iOS development) - macOS only
- CocoaPods (for iOS dependencies) - macOS only
- Android Studio (for Android development)
- Java Development Kit (JDK)

## Installation

1. **Navigate to the project directory**:
   ```bash
   cd SymptomTracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install iOS dependencies** (macOS only):
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

## Running the App

### iOS (macOS only)

```bash
npm run ios
```

Or open the project in Xcode:
```bash
open ios/SymptomTracker.xcworkspace
```
Then click the Run button in Xcode.

### Android

1. Start an Android emulator or connect a physical device
2. Run:
   ```bash
   npm run android
   ```

## Usage Guide

### 1. Create a Symptom Tracker
- Open the app
- Tap "Add New Symptom"
- Enter a name (e.g., "Eczema", "Headache", "Back Pain")
- Tap "Create Symptom"

### 2. Log a Symptom Entry
- From the home screen, tap on a symptom card
- **Add Photo** (optional): Tap "Add Photo" to take a picture or choose from gallery
- **Rate Severity** (optional): Tap a number from 1-10 to rate the symptom
- **Add Notes** (optional): Write any observations, triggers, medications taken, etc.
- Tap "Save Entry"

### 3. View Timeline
- From the home screen, tap "View Timeline"
- See all your entries across all symptoms
- Each entry shows:
  - Symptom name
  - Date and time
  - Photo (if added)
  - Rating with visual bar
  - Notes

### 4. Delete Items
- **Delete Entry**: In the timeline, tap "Delete" on any entry
- **Delete Symptom**: On the home screen, tap "Delete" on a symptom card

## Project Structure

```
SymptomTracker/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx           # Main screen listing symptoms
│   │   ├── CreateSymptomScreen.tsx  # Create new symptom tracker
│   │   ├── LogEntryScreen.tsx       # Log a symptom entry
│   │   └── TimelineScreen.tsx       # View all entries
│   ├── services/
│   │   └── storage.ts               # AsyncStorage service layer
│   └── types/
│       └── index.ts                 # TypeScript type definitions
├── App.tsx                          # Main app with navigation
└── package.json
```

## Permissions

### iOS
The app requests the following permissions (configured in `ios/SymptomTracker/Info.plist`):
- Camera access
- Photo library access
- Photo library add access

### Android
The app requests the following permissions (configured in `android/app/src/main/AndroidManifest.xml`):
- Camera
- Read external storage
- Write external storage
- Read media images

## Data Storage

All data is stored locally on your device using AsyncStorage:
- **Symptoms**: List of all symptom trackers you've created
- **Entries**: All logged symptom entries with photos, ratings, and notes

Note: Data is not synced to the cloud and will be lost if you uninstall the app.

## Future Enhancements

Potential features to add:
- Export data to CSV/PDF
- Charts and graphs for tracking trends over time
- Reminders to log symptoms
- Tags/categories for entries
- Search and filter functionality
- Cloud backup/sync
- Multiple user profiles
- Date/time fields
- Duration tracking
- Yes/No checkboxes
- Multiple choice options

## Troubleshooting

### iOS Build Issues
- Make sure CocoaPods is installed: `sudo gem install cocoapods`
- Clean build: `cd ios && pod deintegrate && pod install && cd ..`
- Clean Xcode cache: Product > Clean Build Folder in Xcode

### Android Build Issues
- Make sure Android SDK is properly installed
- Check that `ANDROID_HOME` environment variable is set
- Clean gradle: `cd android && ./gradlew clean && cd ..`

### Image Picker Not Working
- Make sure permissions are granted in device settings
- On iOS, check Info.plist has the required permission keys
- On Android, check AndroidManifest.xml has the required permissions

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please check the React Native documentation:
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started)
- [react-native-image-picker](https://github.com/react-native-image-picker/react-native-image-picker)
