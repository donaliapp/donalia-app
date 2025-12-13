/**
 * Tab Bar Configuration Constants
 * Centralized values for bottom navigation styling
 */
export const TAB_BAR = {
    // Icon size (default is 24px, increased for better visibility)
    iconSize: 28,

    // Tab bar height (excluding safe area)
    height: 60,

    // Label styling
    labelFontSize: 12,
    labelFontWeight: '600' as const,

    // Padding (top only, bottom handled by safe area)
    paddingTop: 8,
} as const;
