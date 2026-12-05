import { siteConfig } from "../config/content";

export default function FooterMarquee() {
  const phrase = `${siteConfig.name} // ${siteConfig.role} // `;
  const line = phrase.repeat(2);

  return (
    <div className="relative z-30 overflow-hidden whitespace-nowrap pb-2">
      <div className="inline-block animate-marquee font-display text-stroke-marquee text-transparent uppercase">
        <span style={{ fontSize: "clamp(40px, 9vw, 120px)" }}>
          {line}
          {line}
        </span>
      </div>
    </div>
  );
}
