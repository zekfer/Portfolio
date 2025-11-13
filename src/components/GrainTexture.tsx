import grainImage from "@/assets/images/grain.jpg";
import React from "react";

interface GrainTextureProps {
  zIndex: number;
}

export const GrainTexture: React.FC<GrainTextureProps> = ({ zIndex }) => {
  return (
    <div
      className="absolute inset-0 opacity-5"
      style={{
        backgroundImage: `url(${grainImage.src})`,
        zIndex: zIndex,
      }}
    ></div>
  );
};
