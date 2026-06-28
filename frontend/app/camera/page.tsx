"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Camera from "@/components/Camera";
import LoadingOverlay from "@/components/LoadingOverlay";
import Toast from "@/components/Toast";

export default function CameraPage() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = async (blob: Blob) => {
    setIsProcessing(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", blob, "capture.jpg");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/scan`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to process image");
      }

      const data = await response.json();
      // Navigate to the newly caught cat's detail page
      router.push(`/collection/${data.id}?new=true`);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] md:h-full relative bg-black">
      <Camera onCapture={handleCapture} />

      {isProcessing && <LoadingOverlay message="Analyzing Cat..." />}
      {error && (
        <Toast
          message={error}
          type="error"
          onClose={() => setError(null)}
          duration={5000}
        />
      )}
    </div>
  );
}
