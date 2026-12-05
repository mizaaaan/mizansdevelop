import { siteConfig } from "../config/content";

export default function HeroImage() {
  return (
    <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[85%] -translate-x-1/2 md:h-[110%]">
      <img
        src={siteConfig.heroImagePath}
        alt={siteConfig.heroImageAlt}
        className="pointer-events-auto h-full w-auto object-contain object-bottom brightness-95 contrast-125 grayscale drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-out hover:scale-[1.04]"
      />
    </div>
  );
}
