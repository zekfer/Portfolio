import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import { GrainTexture } from "@/components/GrainTexture";

export const ContactSection = () => {
  return (
    <div className=" py-16 pt-12 lg:py-24 lg:pt-20">
      <div className="container ">
        <div className="bg-gradient-to-r from-emerald-300 to-sky-400 text-gray-900 py-8 px-10 rounded-3xl text-center md:text-left relative overflow-hidden z-0 ">
          <GrainTexture zIndex={-10} />
          <div className="flex flex-col gap-8 md:gap-16 md:flex-row items-center ">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl">
                Lets create something amazing together
              </h2>
              <p className="text-sm md:text-base mt-2">
                Ready to bring your next project to life?, Lets connect and
                discuss how i can help you achieve your goals.
              </p>
            </div>
            <div>
              <button className="text-white bg-gray-900 inline-flex items-center gap-2 px-6 h-12 rounded-xl w-max border border-gray-900 ">
                <span className="font-semibold">Contact Me</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
