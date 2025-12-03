"use client";

import { useEffect, useRef } from "react";

interface LightRaysProps {
  raysOrigin?: "top-center" | "center" | "bottom-center";
  raysColor?: string;
  raysSpeed?: number;
  lightSpread?: number;
  rayLength?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  noiseAmount?: number;
  distortion?: number;
  className?: string;
}

export default function LightRays({
  raysOrigin = "top-center",
  raysColor = "#00ffff",
  raysSpeed = 1.5,
  lightSpread = 0.8,
  rayLength = 1.2,
  followMouse = true,
  mouseInfluence = 0.1,
  noiseAmount = 0.1,
  distortion = 0.05,
  className = "",
}: LightRaysProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  const colorToRgba = (color: string, opacity: number): string => {
    // Si c'est déjà au format rgba, on le retourne tel quel
    if (color.startsWith("rgba")) return color;

    // Si c'est au format rgb, on convertit en rgba
    if (color.startsWith("rgb(")) {
      return color.replace("rgb(", "rgba(").replace(")", `, ${opacity})`);
    }

    // Si c'est au format hex, on convertit en rgba
    if (color.startsWith("#")) {
      const hex = color.replace("#", "");
      const r = Number.parseInt(hex.substring(0, 2), 16);
      const g = Number.parseInt(hex.substring(2, 4), 16);
      const b = Number.parseInt(hex.substring(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }

    // Par défaut, on retourne la couleur telle quelle avec rgba
    return `rgba(0, 255, 255, ${opacity})`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    if (followMouse) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const originX = canvas.width / 2;
      let originY = 0;

      if (raysOrigin === "center") {
        originY = canvas.height / 2;
      } else if (raysOrigin === "bottom-center") {
        originY = canvas.height;
      }

      const rayCount = 50;
      const maxLength = Math.max(canvas.width, canvas.height) * rayLength;

      for (let i = 0; i < rayCount; i++) {
        const angle =
          (i / rayCount) * Math.PI * lightSpread - (Math.PI * lightSpread) / 2;

        const gradient = ctx.createLinearGradient(
          originX,
          originY,
          originX + Math.cos(angle) * maxLength,
          originY + Math.sin(angle) * maxLength
        );

        gradient.addColorStop(0, colorToRgba(raysColor, 0.25));
        gradient.addColorStop(0.5, colorToRgba(raysColor, 0.06));
        gradient.addColorStop(1, colorToRgba(raysColor, 0));

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.moveTo(originX, originY);
        ctx.lineTo(
          originX + Math.cos(angle + time * raysSpeed * 0.01) * maxLength,
          originY + Math.sin(angle + time * raysSpeed * 0.01) * maxLength
        );
        ctx.stroke();
      }

      time += 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (followMouse) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    raysOrigin,
    raysColor,
    raysSpeed,
    lightSpread,
    rayLength,
    followMouse,
    mouseInfluence,
    noiseAmount,
    distortion,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      style={{ opacity: 0.3 }}
    />
  );
}
