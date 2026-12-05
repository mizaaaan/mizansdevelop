import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ScrambleText from "./ScrambleText";
import { siteConfig } from "../config/content";

const WORD_INTERVAL = 4000;
const BIO_LOOP_INTERVAL = 7000;

export default function HeroContent() {
  const [wordIndex, setWordIndex] = useState(0);
  const [bioKey, setBioKey] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % siteConfig.rotatingWords.length);
    }, WORD_INTERVAL);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setBioKey((k) => k + 1);
    }, BIO_LOOP_INTERVAL);
    return () => clearInterval(id);
  }, []);

  const bio = siteConfig.bio;

  return (
    <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display uppercase leading-[0.9]">
        <span
          className="block text-stroke-1 text-transparent md:text-stroke-2"
          style={{ fontSize: "clamp(17px, 5vw, 70px)" }}
        >
          Design With
        </span>
        <span
          className="block text-accent"
          style={{ fontSize: "clamp(50px, 14vw, 180px)" }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={siteConfig.rotatingWords[wordIndex]}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="inline-block"
            >
              <ScrambleText text={siteConfig.rotatingWords[wordIndex]} />
            </motion.span>
          </AnimatePresence>
        </span>
      </h1>

      <p className="mt-6 max-w-xl font-sans text-sm text-white/50 md:text-base">
        <AnimatePresence mode="wait">
          <motion.span key={bioKey} className="inline">
            {bio.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.05, delay: i * 0.02 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </p>
    </div>
  );
}
