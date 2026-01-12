# Daily Quote App

A minimal, modern mobile app for daily inspiration, built with React Native.

## Features

-   **Inspiring Quotes**: Get a new random quote daily to stay motivated.
-   **Favorites**: Save quotes you love for quick access later.
-   **Share**: Easily share quotes with friends and family.
-   **Offline Friendly**: Works perfectly without an internet connection.
-   **Modern Design**: Clean, minimal UI with a focus on typography and readability.

## Screenshots

<p float="left">
  <img src="screenshots/home.png" width="300" />
  <img src="screenshots/favorites.png" width="300" /> 
</p>

## Setup Instructions

### Prerequisites
-   Node.js (> 18)
-   React Native CLI or Expo
-   CocoaPods (for iOS)
-   JDK & Android Studio (for Android)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd DailyQuoteApp
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Install iOS dependencies (Mac only):**
    ```bash
    cd ios && pod install && cd ..
    ```

### Running the App

-   **iOS:**
    ```bash
    npm run ios
    ```

-   **Android:**
    ```bash
    npm run android
    ```

## AI Coding Approach & Tools

This project was built using an **Agency-Driven Development** approach with **Antigravity**, an advanced AI coding assistant.

### AI Tools Used
-   **Antigravity Agent**: For orchestration, planning, implementation, and debugging.
-   **Google Gemini**: Underlying reasoning and code generation.
-   **Imagen**: For generating high-fidelity UI mockups.

### Process
1.  **Requirement Analysis**: Understood the goal of a minimal quote app.
2.  **Visual Design**: Generated UI mockups using AI image generation to visualize the "clean, minimal, modern" aesthetic.
3.  **Implementation**:
    -   Set up React Native project structure.
    -   Built reusable components (`QuoteCard`, `EmptyState`).
    -   Implemented Navigation and Storage logic.
4.  **Verification & Debugging**:
    -   Verified Android build and fixed native dependency issues (`react-native-screens`).
    -   Resolved missing vector icons by configuring `build.gradle`.

## Design

The design philosophy was "Content First". We used a soft off-white background with a rounded card layout to make the quote stand out. Typography is a mix of Serif (for quotes) and Sans-Serif (for metadata) to create a premium feel.
