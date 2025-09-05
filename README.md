Class Schedule Tracker - React Native App
A sleek and modern mobile application built with React Native and Expo to help students at Siksha 'O' Anusandhan (ITER) keep track of their class schedules. The app provides a clean, at-a-glance view of the daily timetable with real-time highlighting of the current class.

🌟 Features
Dynamic Schedule View: Displays the full weekly class schedule, day by day.

Real-time Highlighting: Automatically highlights the current day and the ongoing class, making it easy to see where you need to be.

Editable Schedule: A dedicated settings screen allows you to:

Update your semester and section.

Add, edit, or remove subjects and teachers.

Customize the daily class schedule with timings and room numbers.

Persistent Storage: All your custom schedule information is saved locally on your device using AsyncStorage.

Lab/Lecture Distinction: Lab classes are visually distinct from regular lecture classes.

Modern UI/UX: Clean, card-based design with smooth animations and a user-friendly interface.

Cross-Platform Ready: Built with Expo, making it easy to extend to other platforms.

Light & Dark Mode: Automatically adapts to your device's theme.

🛠️ Tech Stack
Framework: React Native with Expo

Navigation: Expo Router (Stack Navigation)

Language: TypeScript

Styling: React Native StyleSheet

Local Storage: @react-native-async-storage/async-storage

UI Components: react-native-reanimated-carousel for the day selector in the editor.

🚀 Getting Started
Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

Prerequisites
Node.js (LTS version recommended)

Git

Expo Go app on your Android or iOS device, or an Android Emulator/iOS Simulator.

Installation
Clone the repository:

git clone [https://github.com/your-username/class-schedule-tracker.git](https://github.com/your-username/class-schedule-tracker.git)
cd class-schedule-tracker

Install dependencies:

npm install

Run the application:

npx expo start

This will start the Metro bundler. Scan the QR code with the Expo Go app on your phone to run the app.

📦 Building a Standalone App (Android APK)
You can create a standalone .apk file to install on your device without needing the Expo Go app. This is handled by Expo Application Services (EAS).

Install the EAS CLI:

npm install -g eas-cli

Log in to your Expo account:

eas login

Configure the build:
The project is already configured with an eas.json file to build an APK.

Start the build:

eas build --platform android

Follow the command-line prompts. The build will run on Expo's servers, and you will get a link to download the .apk file once it's complete.

📁 Project Structure
.
├── app/                  # Main directory for all screens and app logic
│   ├── components/       # Reusable components (e.g., ClassCard)
│   ├── constants/        # Static data (e.g., Colors)
│   ├── hooks/            # Custom hooks (e.g., useScheduleData)
│   ├── styles/           # Centralized stylesheets
│   ├── types/            # TypeScript type definitions
│   ├── _layout.tsx       # Root stack navigator layout
│   ├── edit.tsx          # The settings/editing screen
│   └── index.tsx         # The main schedule screen
├── assets/               # Fonts, icons, and images
├── babel.config.js       # Babel configuration
└── eas.json              # EAS build configuration

🤝 Contributing
Contributions are welcome! If you have ideas for new features or improvements, feel free to open an issue or submit a pull request.

Fork the Project

Create your Feature Branch (git checkout -b feature/AmazingFeature)

Commit your Changes (git commit -m 'Add some AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)

Open a Pull Request

📜 License
This project is licensed under the MIT License - see the LICENSE.md file for details.