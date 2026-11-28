"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { useSectionVisualAnimation } from "../hooks/useSectionVisualAnimation";

export default function SectionVisual({
  src,
  alt = "Portfolio 3D visual",
  direction = "right", // "left" | "right" | "center"
  standalone = false,
  size = "default", // "default" | "large"
  priority = false,
  className = "",
}) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const isLarge = size === "large";

  useSectionVisualAnimation({ containerRef, imgRef, direction });

  const containerSizeClasses = standalone
    ? "py-8 md:py-14 max-w-lg md:max-w-xl lg:max-w-2xl mx-auto"
    : isLarge
      ? "max-w-xl md:max-w-2xl lg:max-w-none mx-auto"
      : "max-w-md lg:max-w-lg mx-auto";

  return (
    <div
      ref={containerRef}
      className={`relative z-10 flex items-center justify-center w-full select-none pointer-events-none transition-all ${containerSizeClasses} ${className}`}
    >
      <div
        className={`relative z-10 w-full flex items-center justify-center ${
          isLarge ? "px-0 sm:px-2" : "px-4"
        }`}
      >
        {/* Glow de acento morado sutil de fondo */}
        <div className="absolute inset-0 bg-purple-500/10 blur-3xl rounded-full scale-75 -z-10" />
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          width={isLarge ? 1000 : 720}
          height={isLarge ? 545 : 720}
          sizes={
            isLarge
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 760px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 672px"
          }
          quality={80}
          priority={priority}
          className={`w-full h-auto object-contain ${
            isLarge
              ? "max-h-[440px] md:max-h-[560px] lg:max-h-[680px]"
              : "max-h-[360px] md:max-h-[460px] lg:max-h-[540px]"
          } drop-shadow-[0_20px_50px_rgba(185,91,216,0.18)] will-change-transform relative z-10`}
        />
      </div>
    </div>
  );
}
