"use client";

import { IMAGES } from "@/assets/images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { useRouter } from "next/navigation";
import CustomButton from "@/components/custom-btn";

const hedline =
  "I build SaaS, web and mobile apps with AI agents and automation, leading a small team from MVP to launch.";

function HeroSection({ heroImage }: { heroImage?: string }) {
  return (
    <div className="relative w-full  bg-[#EAFECF] overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-90"
        style={{
          backgroundImage: `url(${IMAGES.ellipse.src})`,
        }}
      />

      <div className="max-w-7xl relative mx-auto w-full flex flex-col h-screen overflow-hidden pt-20 ">
        {/* Headline */}
        <div className="relative z-10 mb-6 flex flex-col items-center px-4 shrink-0">
          <Headline />
        </div>

        {/* Image */}
        <div
          style={{ animation: "hero-rise 0.7s ease-out 0.3s both" }}
          className="flex-1 relative flex items-end justify-center overflow-hidden"
        >
          <Image
            src={heroImage ?? IMAGES.ritik_full.src}
            width={920}
            height={1190}
            alt="Ritik Chhipa"
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 90vw, 600px"
            className="z-10 h-full w-auto object-contain object-bottom"
          />
        </div>

        <MiddleSection />

        {/* MiddleSection */}
        <div
          style={{ animation: "hero-rise 1s ease-out 0.5s both" }}
          className="relative z-20 shrink-0"
        >
          <BottomSection />
        </div>
      </div>
      {/* Fade into the white page below (CSS, no image to download) */}
      <div className="pointer-events-none z-10 absolute inset-x-0 bottom-0 h-[280px] bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}

export default HeroSection;

const AvailableBadge = () => {
  return (
    <div className="flex z-10 items-center gap-3 bg-white rounded-full px-4 py-2 ">
      <div className="relative">
        <div className="w-3 h-3 absolute bg-lime-400 rounded-full animate-ping"></div>
        <div className="w-3 h-3 bg-lime-400 rounded-full"></div>
      </div>
      <span className="text-gray-700 font-dm-sans text-sm">
        Available for new projects
      </span>
    </div>
  );
};

const MiddleSection = () => {
  return (
    <div
      style={{ animation: "hero-fade-up 0.7s ease-out 0.5s both" }}
      className=" hidden md:flex px-4 absolute h-full w-full justify-between items-center"
    >
      <AvailableBadge />

      <div className=" z-10 hidden sm:block right-4 md:right-10  font-normal       max-w-[350px] text-gray-700 font-dm-sans   ">
        {hedline}
      </div>
    </div>
  );
};
const Headline = () => {
  return (
    <div className="w-full text-center">
      {/* Heading 1 */}
      <h1
        style={{ animation: "hero-rise 0.6s ease-out 0.3s both" }}
        className="text-4xl sm:text-4xl md:text-6xl text-gray-900 lg:text-7xl font-dm-sans font-normal"
      >
        Hi I’m Ritik
      </h1>

      {/* Heading 2 */}
      <h2
        style={{ animation: "hero-rise 0.7s ease-out 0.3s both" }}
        className="text-5xl md:text-7xl mb-2 lg:text-8xl text-gray-900 tracking-tight font-newsreader italic font-extralight"
      >
        Software developer
      </h2>

      {/* Badge */}
      <div
        style={{ animation: "hero-zoom-in 1s ease-out 0.3s both" }}
        className="md:hidden flex justify-center"
      >
        <AvailableBadge />
      </div>
    </div>
  );
};

const BottomSection = () => {
  const { push } = useRouter();
  return (
    <div className="flex gap-6 mb-10 md:mb-10   flex-col-reverse  md:flex-row px-4   z-20  absolute bottom-0 w-full max-w-7xl  items-center justify-center md:justify-between flex-1">
      <div className="flex flex-col items-start justify-center">
        {/* Bottom Left - Social Proof */}
        <div className="flex items-center gap-4 ">
          <div className="flex -space-x-3">
            <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
              <Avatar className="border-2 border-gray-200">
                <AvatarImage src={IMAGES.avatars[1].src} alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar className="border-2 border-gray-200">
                <AvatarImage src={IMAGES.avatars[2].src} alt="@maxleiter" />
                <AvatarFallback>LR</AvatarFallback>
              </Avatar>
              <Avatar className="border-2 border-gray-200">
                <AvatarImage src={IMAGES.avatars[3].src} alt="@evilrabbit" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </div>
          </div>
          <div className="text-sm  font-dm-sans  text-gray-700">
            <p className="">Trusted by over</p>
            <p className="">
              <span className="text-gray-900 font-semibold">50+</span> happy
              clients
            </p>
          </div>
        </div>
      </div>

      <CustomButton
        onClick={() => push("/contact")}
        label="Book a Call"
      />

      <div className="text-sm md:hidden block text-gray-700 font-dm-sans text-center max-w-xs">
        {hedline}
      </div>
    </div>
  );
};
