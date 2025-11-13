import React, {
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  PropsWithChildren,
} from "react";
import { GrainTexture } from "./GrainTexture";
import { twMerge } from "tailwind-merge";

export const Card = ({
  className,
  children,
  ...other
}: ComponentPropsWithoutRef<"div">) => {
  return (
    <div
      className={twMerge(
        "bg-gray-800 rounded-3xl relative z-0 overflow-hidden after:z-10 after:absolute after:content-[''] after:inset-0 after:outline-2 after:outline after:-outline-offset-2 after:outline-white/20 after:rounded-3xl after:pointer-events-none ",
        className
      )}
      {...other}
    >
      <GrainTexture zIndex={-10} />
      {children}
    </div>
  );
};
