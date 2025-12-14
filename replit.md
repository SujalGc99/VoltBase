# VoltBase - Replit Agent Guidelines

## Overview

VoltBase is a single-user, local-first mobile app for learning about electronic components. Built with React Native and Expo, it helps beginners understand electronics through browsable categories, component details, pin diagrams, and beginner-friendly explanations. The app uses local JSON data (no external APIs for content) and focuses on educational clarity.

**Key Features:**
- Browse 6 electronic component categories (Microcontrollers, Sensors, Power, Actuators, Basic Components, Display/Communication)
- View detailed component information with specs, uses, and tips
- Component images and ratings
- Clean, minimal UI with smooth animations

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (React Native + Expo)
- **Framework:** Expo SDK 54 with React Native 0.81
- **Navigation:** React Navigation with Native Stack and Bottom Tabs
  - Stack flow: Splash → MainTabs (Home/Categories/About) → ComponentList → ComponentDetail
- **Styling:** Custom theme system in `client/constants/theme.ts` with light/dark mode support
- **Animations:** React Native Reanimated for smooth transitions and gestures
- **Path Aliases:** `@/` maps to `client/`, `@shared/` maps to `shared/`

### Data Layer
- **Local-first approach:** Component and category data stored in TypeScript files (`client/data/categories.ts`, `client/data/components.ts`)
- **No authentication required:** Single-user app with no login
- **Images:** Component images stored in `assets/images/components/` and referenced via require()

### Backend (Express)
- **Server:** Express.js with TypeScript, runs on port 5000
- **Database Schema:** PostgreSQL with Drizzle ORM (schema in `shared/schema.ts`)
- **Storage:** In-memory storage implementation available (`server/storage.ts`)
- **Note:** Backend currently minimal - primarily supports Expo development workflow

### Key Design Decisions

1. **Local JSON over API:** Chose embedded data for offline-first experience and simplicity. Trade-off: Updates require app rebuilds.

2. **Stack + Tab Navigation Hybrid:** Tabs for main sections (Home, Categories, About), stack for drill-down (component lists/details). Provides familiar mobile UX.

3. **Custom Theme System:** Centralized colors, spacing, typography in `client/constants/theme.ts`. Supports automatic light/dark mode via `useTheme` hook.

4. **Component-based Architecture:** Reusable UI components in `client/components/` (ThemedText, ThemedView, Card, ErrorBoundary).

## External Dependencies

### Core Libraries
- **expo:** ^54.0.23 - Core framework
- **react-native:** 0.81.5 - Mobile runtime
- **@react-navigation/native-stack, bottom-tabs:** Navigation
- **react-native-reanimated:** ~4.1.1 - Animations
- **react-native-gesture-handler:** ~2.28.0 - Gestures
- **react-native-safe-area-context:** ~5.6.0 - Safe area handling

### Backend/Database
- **express:** ^4.21.2 - HTTP server
- **drizzle-orm:** ^0.39.3 - Database ORM
- **pg:** ^8.16.3 - PostgreSQL client (requires DATABASE_URL env var for migrations)
- **zod:** ^3.24.2 - Schema validation

### Development
- **tsx:** TypeScript execution
- **drizzle-kit:** Database migrations (`npm run db:push`)

### Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (required for Drizzle migrations)
- `REPLIT_DEV_DOMAIN` - Expo development URL configuration
- `REPLIT_DOMAINS` - CORS allowed origins