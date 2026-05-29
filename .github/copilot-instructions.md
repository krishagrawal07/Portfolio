# 3D Creator Portfolio - Development Instructions

## Project Overview

This is a modern portfolio landing page for a 3D creator named Jack, built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React. The site features premium animations, responsive design, and scroll-driven interactions.

## Key Technologies

- React 18.3.1 with TypeScript
- Vite 5.0.8 for fast development
- Tailwind CSS 3.4.1 for styling
- Framer Motion 12.38.0 for animations
- Lucide React 0.344.0 for icons

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── FadeIn.tsx       # Scroll-triggered fade animation wrapper
│   ├── Magnet.tsx       # Mouse-following magnetic hover effect
│   ├── ContactButton.tsx # Gradient contact CTA button
│   ├── LiveProjectButton.tsx # Ghost outline project button
│   ├── AnimatedText.tsx # Character-by-character scroll animation
│   └── index.ts         # Component exports
├── sections/            # Page sections
│   ├── HeroSection.tsx      # Full-height hero with navbar and portrait
│   ├── MarqueeSection.tsx   # Scrolling image gallery
│   ├── AboutSection.tsx     # About section with animated text
│   ├── ServicesSection.tsx  # 5 service offerings
│   ├── ProjectsSection.tsx  # Sticky-stacking project showcase
│   └── index.ts             # Section exports
├── App.tsx              # Main app component
├── main.tsx             # React DOM entry point
├── index.css            # Global styles and Tailwind imports
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── postcss.config.js    # PostCSS configuration for Tailwind
```

## Development Workflow

### Setup & Installation

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Build for production: `npm run build`
4. Preview build: `npm run preview`

### Adding New Sections

1. Create component in `src/sections/`
2. Import in `src/App.tsx`
3. Add to JSX render order
4. Use FadeIn component for animations
5. Export from `src/sections/index.ts`

### Updating Styles

- Global styles in `src/index.css`
- Tailwind theme extensions in `tailwind.config.js`
- Component-scoped styles use Tailwind utility classes
- Custom gradients and animations in global CSS

### Component Patterns

- **FadeIn**: Wrap elements for scroll-triggered animations
- **Magnet**: Wrap images/elements for mouse-following effects
- **AnimatedText**: For character-by-character scroll reveals
- **ContactButton/LiveProjectButton**: Use for CTAs throughout site

## Design System

### Colors

- Dark Background: #0C0C0C
- Light Text: #D7E2EA
- Gradient: linear-gradient(180deg, #646973 0%, #BBCCD7 100%)
- White: #FFFFFF
- Accent Purple: #7621B0, #B600A8

### Typography

- Font: 'Kanit' from Google Fonts (weights 300-900)
- Uses CSS clamp() for fluid typography
- Hero heading uses gradient text effect

### Responsive Breakpoints

- Mobile: default (< 640px)
- sm: 640px
- md: 768px
- lg: 1024px

## Key Features

### Scroll Animations

- Marquee section: Scroll-driven horizontal image movement
- Project cards: Scale-based sticky stacking effect
- Text animation: Character reveals based on scroll position

### Interactive Elements

- Magnetic hover effects on portrait and images
- Gradient buttons with custom box shadows
- Smooth scroll-to-section navigation

### Performance

- Lazy loading for marquee images
- Passive event listeners for scroll
- willChange transforms on animated elements
- Vite optimizations and code splitting

## Common Tasks

### Changing Portfolio Content

1. Update project data in `ProjectsSection.tsx` - `projects` array
2. Modify service items in `ServicesSection.tsx` - `services` array
3. Update text in respective section components
4. Replace image URLs as needed

### Adding New Navigation Links

Update `navLinks` array in `HeroSection.tsx` and ensure corresponding sections have matching IDs

### Adjusting Animation Timing

FadeIn delays and durations are configurable props:
```tsx
<FadeIn delay={0.2} duration={0.8} y={20}>
  {children}
</FadeIn>
```

## Debugging Tips

- Check console for TypeScript errors
- Use React DevTools to inspect component structure
- Framer Motion DevTools for animation debugging
- Tailwind IntelliSense for CSS class suggestions

## Browser Testing

Test on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Build & Deployment

1. Run `npm run build` to create optimized production build
2. Output is in `dist/` directory
3. Deploy to hosting platform (Vercel, Netlify, AWS S3, etc.)
4. Ensure environment is Node.js compatible

## Additional Resources

- React documentation: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion
- Vite: https://vitejs.dev
- TypeScript: https://www.typescriptlang.org
