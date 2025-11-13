/* eslint-disable react/no-unescaped-entities */
import memoji from "@/assets/images/memoji-computer.png";
import ArrowDown from "@/assets/icons/arrow-down.svg";
import Image from "next/image";
import { HeroBg } from "@/components/HeroBg";
export const HeroSection = () => {
  return (
    <div className="py-32 md:py-48 lg:py-64 relative z-0 overflow-x-clip">
      <HeroBg />
      <div className="container">
        <div className="flex flex-col items-center">
          <Image src={memoji} className="size-[100px]" alt="avatar" />
          <div className="bg-gray-950 border border-gray-800 px-4 py-1.5 rounded-lg inline-flex items-center gap-4">
            <div className="bg-green-500 size-2.5 rounded-full relative">
              <div className="bg-green-500 absolute inset-0 rounded-full animate-ping-large"></div>
            </div>
            <div className="text-sm font-medium">
              Available For New Porjects
            </div>
          </div>
          <div className="max-w-lg mx-auto">
            <h1 className="text-3xl font-serif md:text-5xl text-center tracking-wide mt-8 ">
              Building Exceptional User Experience
            </h1>
            <p className="mt-4 text-white/60 text-center md:text-lg">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias
              distinctio hic incidunt non nobis aperiam reprehenderit molestias
              odit nesciunt eaque illo! Autem.
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items center mt-8 gap-4">
            <button className="inline-flex items-center gap-2 border border-white/25 px-6 h-12 rounded-xl">
              <span className="font-semibold">Explore My World</span>
              <ArrowDown className="size-4" />
            </button>
            <button className="inline-flex items-center gap-2 border border-white bg-white px-6 h-12 rounded-xl  text-gray-950">
              <span>👋</span>
              <span>Let's Connect</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
