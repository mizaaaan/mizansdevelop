import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowLeft } from "lucide-react";
import { siteConfig } from "../config/content";

interface InfoDrawerProps {
  open: boolean;
  onClose: () => void;
}

type View = "menu" | string;

const BUDGETS = ["< $2k", "$2k – $5k", "$5k – $15k", "$15k+"];

export default function InfoDrawer({ open, onClose }: InfoDrawerProps) {
  const [view, setView] = useState<View>("menu");

  const handleClose = () => {
    onClose();
    // Reset back to the main menu after the exit animation finishes.
    setTimeout(() => setView("menu"), 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 z-40 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.aside
            key="drawer"
            className="fixed right-0 top-0 z-50 h-full w-full border-l border-white/5 bg-drawer sm:max-w-xl md:max-w-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/5 bg-drawer/90 px-6 py-5 backdrop-blur">
              {view === "menu" ? (
                <span className="font-mono text-xs uppercase tracking-widest text-white/60">
                  Menu
                </span>
              ) : (
                <button
                  onClick={() => setView("menu")}
                  className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/60 hover:text-accent"
                >
                  <ArrowLeft size={14} /> Back
                </button>
              )}
              <button
                onClick={handleClose}
                className="text-white/60 hover:text-accent"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="h-[calc(100%-64px)] overflow-y-auto px-6 py-8">
              {view === "menu" && (
                <ul className="flex flex-col gap-2">
                  {siteConfig.drawerSections.map((section) => (
                    <li key={section}>
                      <button
                        onClick={() => setView(section)}
                        className="font-display w-full py-3 text-left text-3xl uppercase text-white transition-colors hover:text-accent"
                      >
                        {section}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {view === "LET'S WORK" && <CommissionForm />}

              {view !== "menu" && view !== "LET'S WORK" && (
                <p className="font-sans text-white/50">
                  Content for &ldquo;{view}&rdquo; goes here.
                </p>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function CommissionForm() {
  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => e.preventDefault()}
    >
      <Field label="Name" name="name" type="text" />
      <Field label="Email" name="email" type="email" />

      <label className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-wide text-white/50">
          Budget
        </span>
        <select
          name="budget"
          className="border-b border-white/20 bg-drawer py-2 font-sans text-white focus:border-accent focus:outline-none"
        >
          {BUDGETS.map((b) => (
            <option key={b} value={b} className="bg-drawer">
              {b}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-wide text-white/50">
          Project details
        </span>
        <textarea
          name="details"
          rows={5}
          className="resize-none border-b border-white/20 bg-transparent py-2 font-sans text-white focus:border-accent focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="mt-2 rounded-full bg-accent py-3 font-mono text-sm uppercase tracking-wide text-black transition-opacity hover:opacity-90"
      >
        Send
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
}: {
  label: string;
  name: string;
  type: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-xs uppercase tracking-wide text-white/50">
        {label}
      </span>
      <input
        type={type}
        name={name}
        className="border-b border-white/20 bg-transparent py-2 font-sans text-white focus:border-accent focus:outline-none"
      />
    </label>
  );
}
