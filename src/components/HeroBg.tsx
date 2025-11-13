import StarIcon from "@/assets/icons/star.svg";
import SparkleIcon from "@/assets/icons/sparkle.svg";
import { HeroOrbit } from "./HeroOrbit";
import { GrainTexture } from "./GrainTexture";

export const HeroBg = () => {
  return (
    <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]">
      <GrainTexture zIndex={-30} />
      <div className="size-[620px] hero-ring"></div>
      <div className="size-[820px] hero-ring"></div>
      <div className="size-[1020px] hero-ring"></div>
      <div className="size-[1220px] hero-ring"></div>
      <HeroOrbit
        size={430}
        rotation={-14}
        shouldOrbit
        shouldSpin
        orbitDutration="30s"
        spinDutration="3s"
      >
        <SparkleIcon className="size-8 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={440}
        rotation={79}
        shouldOrbit
        shouldSpin
        orbitDutration="32s"
        spinDutration="3s"
      >
        <SparkleIcon className="size-5 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={520}
        rotation={-41}
        shouldOrbit
        shouldSpin
        orbitDutration="34s"
        spinDutration="3s"
      >
        <SparkleIcon className="size-2 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={530}
        rotation={178}
        shouldOrbit
        shouldSpin
        orbitDutration="36s"
        spinDutration="3s"
      >
        <SparkleIcon className="size-10 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={550}
        rotation={20}
        shouldOrbit
        shouldSpin
        orbitDutration="38s"
        spinDutration="6s"
      >
        <StarIcon className="size-12 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={590}
        rotation={98}
        shouldOrbit
        shouldSpin
        orbitDutration="40s"
        spinDutration="6s"
      >
        <StarIcon className="size-8 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={650}
        rotation={-5}
        shouldOrbit
        shouldSpin
        orbitDutration="42s"
        spinDutration="3s"
      >
        <SparkleIcon className="size-2 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={710}
        rotation={144}
        shouldOrbit
        shouldSpin
        orbitDutration="44s"
        spinDutration="3s"
      >
        <SparkleIcon className="size-14 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={720}
        rotation={85}
        shouldOrbit
        shouldSpin
        orbitDutration="46s"
        spinDutration="3s"
      >
        <SparkleIcon className="size-2 text-emerald-300" />
      </HeroOrbit>
      <HeroOrbit
        size={800}
        rotation={-72}
        shouldOrbit
        shouldSpin
        orbitDutration="48s"
        spinDutration="6s"
      >
        <StarIcon className="size-28 text-emerald-300" />
      </HeroOrbit>
    </div>
  );
};
