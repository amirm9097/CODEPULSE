"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useUi } from "@/app/providers";

export default function ToastHost() {
  const { toasts } = useUi();
  return (
    <div
      aria-live="polite"
      className="fixed bottom-[18px] end-[18px] z-[100] grid gap-2"
    >
      <AnimatePresence>
        {toasts.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            style={{
              background: "var(--surface-2)", border: "1px solid var(--border-strong)",
              boxShadow: "var(--shadow)",
            }}
            className="flex w-[min(340px,calc(100vw-36px))] items-center gap-[9px] rounded-[9px] px-[14px] py-3"
          >
            <Check size={15} />
            <span>{item.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
