---
name: Vibrant Commerce
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e3e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#5b403b'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#8f7069'
  outline-variant: '#e3beb6'
  surface-tint: '#b62506'
  primary: '#b22204'
  on-primary: '#ffffff'
  primary-container: '#d63c1e'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb4a4'
  secondary: '#a73a00'
  on-secondary: '#ffffff'
  secondary-container: '#fc7135'
  on-secondary-container: '#5e1d00'
  tertiary: '#006385'
  on-tertiary: '#ffffff'
  tertiary-container: '#007ea7'
  on-tertiary-container: '#fbfcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad3'
  primary-fixed-dim: '#ffb4a4'
  on-primary-fixed: '#3e0500'
  on-primary-fixed-variant: '#8d1600'
  secondary-fixed: '#ffdbce'
  secondary-fixed-dim: '#ffb599'
  on-secondary-fixed: '#370e00'
  on-secondary-fixed-variant: '#802a00'
  tertiary-fixed: '#c2e8ff'
  tertiary-fixed-dim: '#76d1ff'
  on-tertiary-fixed: '#001e2c'
  on-tertiary-fixed-variant: '#004d67'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e3e2e2'
  background-gray: '#F5F5F5'
  border-light: '#E8E8E8'
  success-green: '#26AA99'
  warning-gold: '#FFBF00'
typography:
  headline-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-lg-mobile:
    fontFamily: Be Vietnam Pro
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-md:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 24px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  price-display:
    fontFamily: Be Vietnam Pro
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.02em
  label-bold:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 14px
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 10px
    fontWeight: '400'
    lineHeight: 12px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 12px
  margin-desktop: 24px
  margin-mobile: 12px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style

The design system is engineered to evoke energy, urgency, and commercial reliability. It targets a broad demographic of mobile-first shoppers who value efficiency and visual clarity. 

The aesthetic follows a **Corporate / Modern** approach with subtle **High-Contrast** accents. It prioritizes high information density without sacrificing legibility. The interface is characterized by clean white surfaces that allow product photography and promotional banners to serve as the primary visual drivers, while the signature brand color provides a consistent navigational anchor. The overall mood is "busy but organized," simulating the bustling atmosphere of a modern digital marketplace.

## Colors

The palette is dominated by a high-chroma primary orange, used strategically for "Call to Action" (CTA) elements, price points, and active states to drive conversion. 

- **Primary Orange:** Used for primary buttons, selection states, and critical branding.
- **Secondary Orange:** A lighter tint used for hover states or secondary promotional accents.
- **Neutrals:** A strict hierarchy of grays. `#FFFFFF` is used for all primary cards and containers. A very light `background-gray` (#F5F5F5) differentiates the page body from the content modules.
- **Functional Colors:** Green is reserved strictly for high-trust indicators (e.g., "Shopee Guarantee" or "Verified"), while gold is used for loyalty and "Shopee Coins" iconography.

## Typography

The design system utilizes **Be Vietnam Pro** for its friendly yet professional tone and exceptional legibility at small sizes—critical for price tags and product specs.

- **Weight Strategy:** Use `600` (Semi-bold) for price displays and section headers to ensure they stand out against vibrant imagery. Use `400` (Regular) for descriptions and secondary metadata.
- **Price Display:** This is a specialized role. Prices should always be prominent, often using the primary brand color to draw the eye immediately.
- **Mobile Scaling:** Large headers downscale on mobile to maximize "above the fold" content. Labels as small as 10px are permitted for tertiary metadata (e.g., "1.2k sold") provided they maintain high contrast against the background.

## Layout & Spacing

The design system employs a **Fixed Grid** for desktop and a **Fluid Grid** for mobile. 

- **Desktop:** A 12-column grid constrained to a 1200px max-width container. Product listings typically occupy 2 columns each (6 items per row) or 2.4 columns (5 items per row).
- **Mobile:** A 2-column fluid grid for product feeds, ensuring product images are large enough to be discernible.
- **Rhythm:** An 8px base unit drives the spacing logic. However, a "Tight" variant (4px) is used within product cards to group related information (price, rating, location) closely, reflecting the high-density commercial requirement.
- **Margins:** Page margins are generous on desktop (24px) but tighten on mobile (12px) to prioritize horizontal screen real estate.

## Elevation & Depth

This design system uses **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows to maintain a clean, "flat" look that emphasizes content over interface chrome.

- **Surface Levels:** 
  - **Level 0 (Background):** `#F5F5F5`. Used for the main body area behind content modules.
  - **Level 1 (Default):** `#FFFFFF`. Used for product cards, white-space sections, and headers.
  - **Level 2 (Hover):** A subtle `0px 1px 12px 0px rgba(0,0,0,0.12)` shadow is applied only on hover to product cards to indicate interactivity.
- **Borders:** Use `#E8E8E8` for subtle separation between list items or for input field boundaries. Borders should be thin (1px) to avoid a "heavy" feel.

## Shapes

The shape language is **Soft** and approachable but retains a professional structure. 

- **Components:** Standard buttons and input fields use a 2px (0.125rem) to 4px (0.25rem) radius.
- **Product Cards:** Use a consistent 2px corner radius for images and containers to maintain a clean, organized grid aesthetic.
- **Promotional Tags:** Small labels (e.g., "Free Shipping" or "Mall") may use a 1px radius or sharp corners to maximize horizontal space.
- **Interactive Circles:** Circular shapes (full roundedness) are reserved strictly for category icons on the home screen and floating action buttons (FABs).

## Components

- **Buttons:** 
  - *Primary:* Solid `#EE4D2D` background with white text. High contrast, no shadow.
  - *Secondary:* White background with `#EE4D2D` border and text.
  - *Ghost:* No border, primary color text.
- **Product Cards:** The most critical component. Must feature a square aspect ratio image, followed by a 2-line truncated title, a prominent price in the primary color, and a bottom row for social proof (rating/units sold).
- **Chips & Tags:** Small, rectangular labels with tiny font sizes (10px-12px). Use these for "Flash Sale" countdowns or "Local Seller" badges. Use background tints of the primary color with 10% opacity for a softer look.
- **Input Fields:** White background with a light gray border. On focus, the border transitions to the primary orange or a neutral dark gray.
- **Tabs:** Underline style. Active tabs are indicated by a primary orange bottom border (2px) and bold text.
- **Flash Sale Bar:** A custom progress bar component using a gradient from `#FF7337` to `#EE4D2D` to show stock depletion, creating visual urgency.