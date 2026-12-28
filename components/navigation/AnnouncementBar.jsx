"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStoreData } from "@/store/storeDataStore";

export default function AnnouncementBar() {
  const announcements = useStoreData((s) => s.homepage?.announcements || []);
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (announcements.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  const current =
    (mounted && announcements[index % Math.max(1, announcements.length)]) ||
    "Complimentary shipping across India on orders above ₹1,999";

  return (
    <div className="relative z-40 bg-charcoal text-ivory h-9 flex items-center justify-center overflow-hidden px-4">
      <AnimatePresence mode="wait">
        <motion.p
          key={current}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.18em] text-ivory/90 text-center truncate"
        >
          {current}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
