# Project Documentation: MyDating

## Overview
MyDating is a comprehensive dating platform consisting of a cross-platform mobile app (Flutter) and a web-based admin panel (React).

## Architecture

### Mobile App (`dating_app`)
- **Framework**: Flutter (Dart)
- **State Management**: Provider
- **Navigation**: GoRouter
- **UI Components**: Custom Widgets + AppinioSwiper for card stack.
- **Key Features**:
  - Authentication (Login/Signup flow simulated)
  - Swipe-based Matching (Home Screen)
  - Real-time Chat UI
  - Profile Management

### Admin Panel (`admin_panel`)
- **Framework**: React (Vite, TypeScript)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Key Features**:
  - Dashboard with Recharts visualization
  - User Management Table
  - Layout with Sidebar Navigation

## Tech Stack
- **Flutter**: Provider, GoRouter, AppinioSwiper, GoogleFonts.
- **React**: Vite, TailwindCSS, Lucide-React, Recharts.

## Setup Instructions

### Mobile App
1. `cd dating_app`
2. `flutter pub get`
3. `flutter run`

### Admin Panel
1. `cd admin_panel`
2. `bun install`
3. `bun dev`

## Changelog
- Initial project structure created.
- Implemented Auth, Home (Swipe), Matches, Chat, Profile screens in Flutter.
- Implemented Dashboard, User List in React Admin.
- configured Routing for both apps.
