```markdown
# vfr-platform

A Next.js + TypeScript prototype of a Virtual Fitting Room UI (3D Try-On & AR Try-On).

Layout:
- HeaderTabs (3D Try-On / AR Try-On) with Framer Motion tab animation
- Center: Avatar (Three.js + React Three Fiber loading a GLB)
- Right: Wardrobe (list of garments)
- Left: Body adjustment sliders (update avatar scale/measurements)
- Bottom: SuggestionBar (AI-like suggestions computed via fit.ts)

Key tech:
- Next.js + TypeScript
- Tailwind CSS v3.4.13
- Framer Motion
- three + @react-three/fiber + @react-three/drei
- @mediapipe/pose + camera_utils for AR pose detection

Install:
1. Place an avatar GLB at public/models/avatar.glb
2. Put garment PNG/JPEG overlays in public/garments/ (names referenced in the UI)
3. npm install
4. npm run dev
5. Open http://localhost:3000

Notes:
- The AR tab uses getUserMedia + MediaPipe Pose to detect body landmarks.
- Garment overlay in AR is a canvas drawing based on shoulder/hip landmarks.
- This repository is a UI prototype. For production, you'll want to:
  - Add robust model asset management
  - Improve AR tracking stability
  - Add permissions/error handling
```