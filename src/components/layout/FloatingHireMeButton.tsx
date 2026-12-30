import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { HireMeButton } from "@/components/ui/hire-me-button";

const HIRE_ME_DISMISSED_KEY = "hire_me_button_dismissed";

export function FloatingHireMeButton() {
  const [isDismissed, setIsDismissed] = useState(
    () => localStorage.getItem(HIRE_ME_DISMISSED_KEY) === "true",
  );

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem(HIRE_ME_DISMISSED_KEY, "true");
  };

  if (isDismissed) return null;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      className="floating-hire fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 group"
    >
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        className="relative"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 rounded-full blur opacity-60 group-hover:opacity-100 transition-opacity animate-pulse" />
        <div className="relative flex items-center bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 rounded-full shadow-lg">
          <HireMeButton />
        </div>
      </motion.div>

      <button
        onClick={handleDismiss}
        className="absolute -top-2 -right-2 w-5 h-5 bg-background border border-border rounded-full flex items-center justify-center md:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity shadow-md hover:bg-secondary"
        aria-label="Dismiss Hire Me"
      >
        <X className="w-3 h-3 text-muted-foreground" />
      </button>
    </motion.div>
  );
}
