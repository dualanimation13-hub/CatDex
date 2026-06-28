"use client";

import { useState, useEffect, useRef } from "react";
import CameraPreview from "./CameraPreview";
import CatchButton from "./CatchButton";

interface CameraProps {
  onCapture: (imageBlob: Blob) => void;
}

export default function Camera({ onCapture }: CameraProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let activeStream: MediaStream | null = null;

    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        setStream(mediaStream);
        activeStream = mediaStream;
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError("Failed to access camera: " + err.message);
        } else {
          setError("Failed to access camera: Unknown error");
        }
      }
    }

    setupCamera();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (!stream) return;

    // Find the video element rendered by CameraPreview
    // Since CameraPreview handles its own ref, we'll create an invisible video element to capture from stream
    const video = document.createElement("video");
    video.srcObject = stream;
    video.play();

    video.onloadedmetadata = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (blob) onCapture(blob);
        }, "image/jpeg", 0.9);
      }
    };
  };

  if (error) {
    return <div className="text-red-500 text-center p-4">{error}</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 relative p-4 pb-0">
        <CameraPreview stream={stream} />
        {/* Hidden canvas for capturing frame */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
      <CatchButton onCapture={handleCapture} disabled={!stream} />
    </div>
  );
}
