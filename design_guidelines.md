# VoltBase - Design Guidelines

## Overview
VoltBase is a single-user, local-first electronics knowledge app for beginners. No authentication required. Focus on clarity, accessibility, and educational value.

## Navigation Architecture

**Stack Navigation (No Tabs)**
- Linear flow: Splash → Home → Component List → Component Detail
- All screens use default navigation header with back button (except Splash and Home)
- Home screen: No back button, custom header with app logo
- Component List: Shows category name in header
- Component Detail: Shows component name in header

## Screen Specifications

### 1. Splash Screen
**Purpose:** Brand introduction, auto-navigate after 2 seconds
**Layout:**
- Full-screen centered content
- No navigation header
- Vertically stacked elements:
  - App logo/icon (large, 120x120px)
  - App name "VoltBase" (large, bold)
  - Tagline "Electronics, Simplified" (smaller, light weight)
- Background: Solid white or subtle blue gradient
- Safe Area: Full screen with insets.top and insets.bottom padding

### 2. Home Screen
**Purpose:** Browse 6 component categories
**Layout:**
- Custom transparent header with "VoltBase" text logo (left-aligned) and optional search icon (right)
- Scrollable 2-column grid of category cards
- Grid spacing: Spacing.lg between cards
- Safe Area: Top inset = headerHeight + Spacing.xl, Bottom inset = insets.bottom + Spacing.xl

**Category Cards:**
- Rounded corners (12px radius)
- White background with subtle shadow (shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: {width: 0, height: 2})
- Aspect ratio: ~1.2:1 (slightly taller than wide)
- Content (vertically centered):
  - System icon (Feather icons, 32px, blue accent color)
  - Category name (medium weight, 16px)
- Pressed state: Scale down to 0.98, reduce opacity to 0.7

### 3. Component List Screen
**Purpose:** Display components filtered by selected category
**Layout:**
- Default navigation header with category name as title
- Scrollable list of component cards
- Safe Area: Top inset = Spacing.lg, Bottom inset = insets.bottom + Spacing.xl

**Component List Cards:**
- Full-width cards with horizontal padding (Spacing.lg)
- Rounded corners (8px radius)
- White background, 1px border (light gray, #E5E5E5)
- Vertical padding: Spacing.md
- Spacing between cards: Spacing.md
- Content:
  - Component name (semibold, 16px, dark text)
  - Short description (regular, 14px, gray text, 2 lines max with ellipsis)
- Pressed state: Light gray background (#F5F5F5)

### 4. Component Detail Screen
**Purpose:** Show comprehensive component information
**Layout:**
- Default navigation header with component name
- Scrollable content area
- Safe Area: Top inset = Spacing.lg, Bottom inset = insets.bottom + Spacing.xl

**Content Structure (vertical stack):**
1. Pin Diagram Section:
   - Placeholder image (aspect ratio 16:9, rounded 12px, light gray background #F0F0F0)
   - Caption: "Pin Diagram" (small, gray text below image)
   
2. Description Section:
   - Section header: "About" (semibold, 18px)
   - Body text (regular, 15px, line height 1.5, dark gray)
   
3. Specifications Section:
   - Section header: "Key Specifications"
   - Bulleted list items (each with • prefix)
   - Items: Regular 14px, gray text
   
4. Common Uses Section:
   - Section header: "Common Uses"
   - Bulleted list items
   
5. Beginner Tips Section:
   - Light blue background card (rounded 12px, padding Spacing.lg)
   - Header: "💡 Beginner Tips" (semibold, 16px)
   - Tip text (regular, 14px)

**Section Spacing:** Spacing.xl between major sections

## Design System

### Color Palette
- Primary Blue: #2563EB (accent color for icons, links, active states)
- Background: #FFFFFF (screens) and #F9FAFB (card backgrounds when needed)
- Text Primary: #111827
- Text Secondary: #6B7280
- Border: #E5E7EB
- Info Background: #EFF6FF (for tip cards)
- Shadow: Black with low opacity (0.05-0.10)

### Typography
- Large Title: 28px, bold (Splash screen app name)
- Title: 20px, semibold (Section headers)
- Headline: 18px, semibold (Detail section headers)
- Body: 15px, regular (Descriptions, content)
- Caption: 14px, regular (List descriptions, specs)
- Small: 13px, regular (Taglines, secondary info)
- System font: Default San Francisco (iOS) / Roboto (Android)

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 12px
- lg: 16px
- xl: 24px
- 2xl: 32px

### Visual Elements
- Card corner radius: 12px (large cards), 8px (list items)
- Icon size: 24px (navigation), 32px (category cards)
- Use Feather icon set from @expo/vector-icons
- All touchable elements must have visual feedback (opacity change or background color change)

### Icons for Categories
Use Feather icons from @expo/vector-icons:
1. Microcontrollers & Boards: "cpu"
2. Sensors: "activity"
3. Power & Voltage: "battery-charging"
4. Actuators & Output Devices: "zap"
5. Basic Electronic Components: "archive"
6. Display & Communication Modules: "monitor"

## Accessibility
- Minimum touch target: 44x44 points
- Color contrast ratio: At least 4.5:1 for body text, 3:1 for large text
- Support Dynamic Type (font scaling)
- Provide meaningful labels for all interactive elements

## Assets Required
**None.** Use system icons (Feather) only. Pin diagram placeholders use colored rectangles with "Pin Diagram Placeholder" text.