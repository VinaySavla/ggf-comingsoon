# GGF Coming Soon Page

A beautiful, animated "Coming Soon" landing page for **Godhra Graduates Forum** built with Next.js, JavaScript, and Tailwind CSS.

## Features

- 🎨 **Animated UI** - Floating particles, gradient animations, and smooth transitions
- 📱 **Fully Responsive** - Works on all devices from mobile to desktop
- ⏱️ **Countdown Timer** - Dynamic countdown to launch date
- 🔗 **Social Media Links** - Instagram, YouTube, and Facebook integration
- ✨ **Modern Design** - Glass morphism effects and gradient overlays
- 🎯 **Email Subscription** - UI ready for newsletter integration

## Color Scheme

The design follows the GGF logo colors:
- **Purple** (#6B2D7B) - Primary brand color
- **Red** (#D42027) - Accent color
- **Green** (#8BC63F) - Highlight color
- **Yellow/Gold** (#FFD700) - Feature accent

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add your logo:
   - Place your logo file as `public/logo.png`
   - Optionally add a `public/favicon.ico`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
ggf-comingsoon/
├── pages/
│   ├── _app.js          # App wrapper with global styles
│   ├── _document.js     # Custom document with fonts
│   └── index.js         # Main coming soon page
├── styles/
│   └── globals.css      # Global styles and animations
├── public/
│   ├── logo.png         # Your GGF logo (add this)
│   └── favicon.ico      # Site favicon (optional)
├── package.json
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js
└── next.config.js
```

## Customization

### Update Launch Date

In `pages/index.js`, modify the launch date:
```javascript
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 90); // 90 days from now
```

### Update Social Links

Social media links are defined in the `SocialLinks` component in `pages/index.js`.

### Modify Colors

Edit the color palette in `tailwind.config.js` under `theme.extend.colors.ggf`.

## Social Media Links

- **Instagram**: https://www.instagram.com/godhara_ggf
- **YouTube**: https://youtube.com/@godharagraduatesforum
- **Facebook**: https://www.facebook.com/share/1GDHQmdeEe/

## License

© 2026 Godhra Graduates Forum. All rights reserved.
