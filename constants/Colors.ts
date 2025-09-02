// constants/Colors.ts

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#111827',
    background: '#f0f4f8', // A softer, modern background color
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    card: '#ffffff',
    cardBorder: '#e5e7eb',
    shadow: '#000000',
    primary: '#3b82f6', // A vibrant blue for current items
    secondaryText: '#6b7280',
    lab: '#fefce8', // A light yellow for lab sessions
    labText: '#a16207',
    labBorder: '#facc15',
  },
  dark: {
    text: '#ecf0f1',
    background: '#121212', // A true dark mode background
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    card: '#1e1e1e',
    cardBorder: '#2f2f2f',
    shadow: '#ffffff',
    primary: '#3b82f6', // Blue stands out well in dark mode too
    secondaryText: '#9ca3af',
    lab: '#2a271a', // A muted yellow for dark mode labs
    labText: '#fde047',
    labBorder: '#eab308',
  },
};
