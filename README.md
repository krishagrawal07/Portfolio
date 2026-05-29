# 3D Creator Portfolio Landing Page

A modern, responsive portfolio landing page for a 3D creator named Jack, built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- **Dark Theme Design**: Premium dark background (#0C0C0C) with gradient text effects
- **Responsive Layout**: Mobile-first design with fluid typography using CSS clamp()
- **Animated Sections**:
  - Hero section with magnetic hover effects
  - Scrolling marquee gallery
  - Character-by-character text animation
  - Sticky stacking project cards with scroll-based scaling
- **Custom Components**:
  - Magnet: Mouse-following magnetic hover effect
  - FadeIn: Scroll-triggered fade animations
  - AnimatedText: Character-by-character reveal animation
  - ContactButton & LiveProjectButton: Custom styled buttons
- **Performance Optimized**: Lazy loading, passive event listeners, willChange transforms

## Technology Stack

- **React** 18.3.1
- **TypeScript** 5.2.2
- **Vite** 5.0.8
- **Tailwind CSS** 3.4.1
- **Framer Motion** 12.38.0
- **Lucide React** 0.344.0

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── FadeIn.tsx
│   ├── Magnet.tsx
│   ├── ContactButton.tsx
│   ├── LiveProjectButton.tsx
│   ├── AnimatedText.tsx
│   └── index.ts
├── sections/           # Page sections
│   ├── HeroSection.tsx
│   ├── MarqueeSection.tsx
│   ├── AboutSection.tsx
│   ├── ServicesSection.tsx
│   ├── ProjectsSection.tsx
│   └── index.ts
├── App.tsx
├── index.css          # Global styles
└── main.tsx
```

## Font

Uses **Kanit** font from Google Fonts with weights 300-900 for a modern, professional appearance.

## Customization

### Colors

- Primary Dark: `#0C0C0C`
- Light Text: `#D7E2EA`
- Gradient: `linear-gradient(180deg, #646973 0%, #BBCCD7 100%)`

### Sections

1. **Hero Section**: Full-height landing with navbar, heading, and magnetic portrait
2. **Marquee Section**: Scrolling image gallery with 21 portfolio previews
3. **About Section**: Introduction with decorative 3D elements
4. **Services Section**: 5 service offerings with descriptions
5. **Projects Section**: 3 showcase projects with sticky card stack effect

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for the portfolio of Jack, a 3D Creator.

## Contact

For inquiries or collaborations, use the Contact Me button throughout the site.
