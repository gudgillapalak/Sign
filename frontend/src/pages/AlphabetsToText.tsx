import React, { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const AlphabetsToText: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [result, setResult] = useState<string>("Camera not started.");
  const [loading, setLoading] = useState<boolean>(false);

  // 🎥 Start camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setResult("Camera started. You can now sign.");
    } catch (error) {
      console.error("Camera access error:", error);
      setResult("Unable to access camera.");
    }
  };

  // 🛑 Stop camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setResult("Camera stopped.");
  };

  // 📸 Capture image & send to Flask backend
  const captureAndSend = async () => {
    if (!videoRef.current || !canvasRef.current) {
      alert("Camera not initialized.");
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg")
    );
    if (!blob) {
      alert("Failed to capture image.");
      return;
    }

    const formData = new FormData();
    formData.append("file", blob, "capture.jpg");

    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:5000/api/alphabets_to_text", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data.result || "No result received from backend.");
    } catch (error) {
      console.error("Error sending to backend:", error);
      setResult("Error connecting to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-10">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 shadow-md rounded-2xl">
              <h1 className="text-4xl font-bold text-center mb-6">🅰️ Alphabets to Text</h1>

              <div className="flex justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full rounded-lg bg-gray-200"
                  style={{ maxHeight: "400px" }}
                ></video>
                <canvas ref={canvasRef} className="hidden"></canvas>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <h3 className="font-semibold mb-2">Recognized Text:</h3>
                <p className="text-lg text-gray-700">{result}</p>
              </div>

              <div className="flex gap-4 mt-6">
                <Button onClick={captureAndSend} disabled={loading} className="flex-1 bg-green-600 hover:bg-green-700">
                  {loading ? "Processing..." : "Capture & Send"}
                </Button>
                <Button onClick={startCamera} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Start Camera
                </Button>
                <Button onClick={stopCamera} className="flex-1 bg-red-600 hover:bg-red-700">
                  Stop Camera
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AlphabetsToText;
