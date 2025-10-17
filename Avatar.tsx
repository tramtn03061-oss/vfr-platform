import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { GarmentItem } from './RightWardrobe';

type Props = {
  mode: '3d' | 'ar';
  garment: GarmentItem | null;
  body: { height: number; chest: number; waist: number };
};

function Model({ scale = 1 }: { scale?: number }) {
  const gltf = useGLTF('/models/avatar.glb') as any;
  return <primitive object={gltf.scene} scale={[scale, scale, scale]} />;
}

/** A small wrapper to auto-rotate the group */
function AutoRotateGroup({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.4; // ~360 deg / ~15s
    }
  });
  return <group ref={ref}>{children}</group>;
}

export default function Avatar({ mode, garment, body }: Props) {
  // For AR mode, we render an absolutely positioned video + canvas via separate implementation.
  if (mode === 'ar') {
    return (
      <div className="w-full h-full rounded-xl relative">
        {/* ARCanvas implemented inline here for simplicity */}
        <AROverlay garment={garment} />
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-xl flex items-center justify-center">
      <Canvas shadows camera={{ position: [0, 1.6, 3], fov: 35 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <Suspense fallback={null}>
          <AutoRotateGroup>
            {/* scale avatar by body.height (simple mapping) */}
            <Model scale={Math.max(0.95, body.height / 170)} />
          </AutoRotateGroup>
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={true} minDistance={1.5} maxDistance={6} />
      </Canvas>
      {/* garment overlay for 3D viewport - simple absolute image */}
      {garment && (
        <img
          src={garment.preview}
          alt={garment.name}
          className="pointer-events-none absolute right-28 top-24 w-48 opacity-90"
        />
      )}
    </div>
  );
}

/**
 * AR overlay using MediaPipe Pose + getUserMedia
 * Draws a garment image transformed on a canvas based on shoulder/hip landmarks.
 */
function AROverlay({ garment }: { garment: GarmentItem | null }) {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const mpPoseRef = React.useRef<any>(null);
  const runningRef = React.useRef(false);

  useEffect(() => {
    let camera: any = null;
    async function init() {
      const video = document.createElement('video');
      video.autoplay = true;
      video.playsInline = true;
      video.style.display = 'none';
      document.body.appendChild(video);
      videoRef.current = video;

      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      video.srcObject = stream;
      await video.play();

      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      canvas.style.position = 'absolute';
      canvas.style.inset = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.objectFit = 'cover';
      canvas.style.borderRadius = '0.75rem';
      canvasRef.current = canvas;
      // Append to nearest container
      const parent = document.querySelector('.app-shell .max-w-[1200px] > div > div:nth-child(2) > div:nth-child(2)');
      (parent || document.body).appendChild(canvas);

      // dynamic import of mediapipe because it's heavy
      const mpPose = (await import('@mediapipe/pose')).Pose;
      const mpCameraUtils = (await import('@mediapipe/camera_utils')).Camera;
      // @ts-ignore
      const pose = new mpPose({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
      });
      pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        enableSegmentation: false,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      });

      pose.onResults((results: any) => {
        if (!canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d')!;
        canvasRef.current.width = video.videoWidth;
        canvasRef.current.height = video.videoHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // draw camera frame lightly (or skip)
        ctx.save();
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 0.85;
        ctx.restore();

        if (results.poseLandmarks && garment) {
          const lm = results.poseLandmarks;
          // use shoulders and hips to position garment
          const leftShoulder = lm[11];
          const rightShoulder = lm[12];
          const leftHip = lm[23];
          const rightHip = lm[24];

          const centerX = (leftShoulder.x + rightShoulder.x) / 2 * canvas.width;
          const centerY = (leftShoulder.y + leftHip.y) / 2 * canvas.height;

          const shoulderDist = Math.hypot(
            (leftShoulder.x - rightShoulder.x) * canvas.width,
            (leftShoulder.y - rightShoulder.y) * canvas.height
          );
          const hipDist = Math.hypot(
            (leftHip.x - rightHip.x) * canvas.width,
            (leftHip.y - rightHip.y) * canvas.height
          );

          const garmentImg = new Image();
          garmentImg.src = garment.preview;
          garmentImg.onload = () => {
            // scale based on shoulderDist
            const targetWidth = Math.max(shoulderDist * 1.6, hipDist * 1.2);
            const targetHeight = (garmentImg.height / garmentImg.width) * targetWidth;
            // compute rotation from shoulders slope
            const angle = Math.atan2(
              (leftShoulder.y - rightShoulder.y) * canvas.height,
              (leftShoulder.x - rightShoulder.x) * canvas.width
            );

            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(angle);
            ctx.globalAlpha = 0.95;
            ctx.drawImage(garmentImg, -targetWidth / 2, -targetHeight * 0.2, targetWidth, targetHeight);
            ctx.restore();
          };
        }
      });

      // @ts-ignore
      camera = new mpCameraUtils(video, {
        onFrame: async () => {
          // @ts-ignore
          await pose.send({ image: video });
        },
        width: 640,
        height: 480
      });
      camera.start();
      mpPoseRef.current = pose;
      runningRef.current = true;
    }

    init().catch((err) => {
      console.error('AR init error', err);
    });

    return () => {
      try {
        if (videoRef.current) {
          const s = videoRef.current.srcObject as MediaStream;
          s?.getTracks().forEach((t) => t.stop());
          videoRef.current.remove();
        }
        if (canvasRef.current) canvasRef.current.remove();
        runningRef.current = false;
      } catch (e) {}
    };
  }, [garment]);

  return (
    <div className="w-full h-full relative rounded-xl overflow-hidden bg-black/5 flex items-center justify-center">
      <div className="text-sm text-slate-600 p-3 z-10">AR Try-On: allow camera permission to overlay garments</div>
    </div>
  );
}