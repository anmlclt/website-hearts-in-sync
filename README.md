# Hearts in Sync

> Your heart beats — theirs answers. Stay close, even miles apart.

A minimalistic landing page for Hearts in Sync, an iOS app that lets two people stay emotionally connected by sharing and visualizing each other's real-time heart rate data through the Apple Watch.

## Features

- 🎨 Dynamic gradient background using [@paper-design/shaders-react](https://paper.design/)
- ✨ Smooth scroll animations with Framer Motion
- 📱 Fully responsive design
- 🔒 Static pages for Terms, Privacy Policy, and Support with FAQ
- ⚡ Built with Vite + React for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/website-hearts-in-sync.git
cd website-hearts-in-sync
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── GradientBackground.jsx
│   ├── Navigation.jsx
│   ├── Hero.jsx
│   ├── Features.jsx
│   ├── UserFlow.jsx
│   └── Footer.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Terms.jsx
│   ├── Privacy.jsx
│   └── Support.jsx
├── App.jsx          # Main app with routing
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Framer Motion** - Animation library
- **@paper-design/shaders-react** - Dynamic gradient effects

## Design Philosophy

The website embodies the app's core values:
- Minimalistic and calming design
- Helvetica Neue typography (light & regular weights)
- Soft color palette (blush pink, lavender, deep violet)
- Apple-inspired elegance

## License

© 2025 Hearts in Sync. All rights reserved.
