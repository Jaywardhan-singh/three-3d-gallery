# 3D Asset Gallery

A React-based frontend application for viewing 3D models in an interactive gallery with modal preview.

## Tech Stack

- **React** - UI framework
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **Three.js** - 3D graphics library
- **Vite** - Build tool and dev server

## Project Structure

```
src/
├── components/
│   ├── Card.jsx          # Grid of asset cards
│   ├── Card.css
│   ├── 3DModel.jsx       # 3D modal viewer component
│   └── 3DModel.css
├── App.jsx               # Main app component with state management
├── App.css
├── model.js              # Model metadata (name, thumbnail, glbPath)
└── main.jsx              # Entry point

public/
└── models/               # Place your .glb files and thumbnails here
```

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Add your 3D models:**
   - Place `.glb` files in `/public/models/` directory
   - Add thumbnail images (PNG/JPG) in the same directory

3. **Update model metadata:**
   - Edit `src/model.js` with your model information:
   ```javascript
   {
     id: 1,
     name: "Your Model Name",
     thumbnail: "/models/your-thumbnail.png",
     glbPath: "/models/your-model.glb"
   }
   ```

4. **Run the development server:**
```bash
npm run dev
```

## Features

- **Grid View**: Responsive grid layout displaying 3D asset cards with thumbnails
- **Interactive 3D Preview**: Click any card to open a modal with an interactive 3D viewer
- **OrbitControls**: 
  - Drag to rotate the model
  - Scroll to zoom (range: 1-100 units)
  - Smooth damping animation (0.5 factor)
  - Panning disabled for focused viewing
- **Auto-scaling**: Models are automatically centered and scaled to fit the viewer
- **Loading States**: Loading spinner while 3D models load
- **Modal Overlay**: Dark translucent background with centered modal
- **Responsive Design**: Works on desktop and mobile devices

## 3D Viewer Controls

- **Mouse Drag**: Rotate the model around
- **Mouse Scroll**: Zoom in/out (min: 1 unit, max: 100 units)
- **Close Button**: Click × or click outside modal to close

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Deployment

This project can be deployed to:
- **Vercel** (recommended for Vite projects)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

Make sure your `.glb` files and thumbnails are in the `public/models/` directory before building.
