import { useState } from "react";
import aiImg from "@/assets/common/chat-ai.png";
import FahriLLMDrawer from "@/components/ai/fahri-llm-drawer";

/** Floating AI assistant trigger, pinned to the bottom-right corner of the viewport. */
export default function FahriLLMFab() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Fahri LLM AI Assistant"
        title="Ask Fahri LLM"
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-accent shadow-lg shadow-accent/30 cursor-pointer
          transition-[transform,opacity,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]
          hover:bg-accent/90 active:scale-[0.97]
          ${open ? "pointer-events-none scale-95 opacity-0" : "scale-100 opacity-100"}`}
      >
        <span
          aria-hidden
          className="inline-block h-6 w-6 bg-white"
          style={{
            maskImage: `url(${aiImg})`,
            maskSize: "contain",
            maskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskImage: `url(${aiImg})`,
            WebkitMaskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
          }}
        />
      </button>

      <FahriLLMDrawer isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}

