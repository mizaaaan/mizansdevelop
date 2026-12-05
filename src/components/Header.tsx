import { siteConfig } from "../config/content";

interface HeaderProps {
  onOpenDrawer: () => void;
}

export default function Header({ onOpenDrawer }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-5 md:px-10">
      <div className="group flex items-center gap-3">
        <span className="font-display uppercase tracking-widest text-white">
          {siteConfig.name}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black transition-transform duration-500 group-hover:rotate-180">
          ✦
        </span>
      </div>

      <nav className="hidden items-center gap-8 font-mono text-xs text-white/70 md:flex">
        {siteConfig.nav.map((item) => (
          <a
            key={item}
            href="#"
            className="transition-colors hover:text-accent"
          >
            {item}
          </a>
        ))}
      </nav>

      <button
        onClick={onOpenDrawer}
        className="rounded-full border border-white/20 px-5 py-2 font-mono text-xs uppercase tracking-wide text-white transition-colors hover:border-accent hover:text-accent"
      >
        Commission
      </button>
    </header>
  );
}
