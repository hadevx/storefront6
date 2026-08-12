import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function RoyalInstituteFullscreenZoom() {
  const [expand, setExpand] = useState(false);
  const [showNewContent, setShowNewContent] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExpand(true), 700);
    const t2 = setTimeout(() => setShowNewContent(true), 1700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const clipPath = `polygon(
    6% 0%, 10% 4%, 14% 0%, 18% 4%, 22% 0%, 26% 4%, 30% 0%, 34% 4%, 38% 0%, 42% 4%, 46% 0%, 50% 4%, 54% 0%, 58% 4%, 62% 0%, 66% 4%, 70% 0%, 74% 4%, 78% 0%, 82% 4%, 86% 0%, 90% 4%, 94% 0%,
    100% 6%, 96% 10%, 100% 14%, 96% 18%, 100% 22%, 96% 26%, 100% 30%, 96% 34%, 100% 38%, 96% 42%, 100% 46%, 96% 50%, 100% 54%, 96% 58%, 100% 62%, 96% 66%, 100% 70%, 96% 74%, 100% 78%, 96% 82%, 100% 86%, 96% 90%, 100% 94%,
    94% 100%, 90% 96%, 86% 100%, 82% 96%, 78% 100%, 74% 96%, 70% 100%, 66% 96%, 62% 100%, 58% 96%, 54% 100%, 50% 96%, 46% 100%, 42% 96%, 38% 100%, 34% 96%, 30% 100%, 26% 96%, 22% 100%, 18% 96%, 14% 100%, 10% 96%, 6% 100%,
    0% 94%, 4% 90%, 0% 86%, 4% 82%, 0% 78%, 4% 74%, 0% 70%, 4% 66%, 0% 62%, 4% 58%, 0% 54%, 4% 50%, 0% 46%, 4% 42%, 0% 38%, 4% 34%, 0% 30%, 4% 26%, 0% 22%, 4% 18%, 0% 14%, 4% 10%, 0% 6%
  )`;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#f2f0e8]">
      {/* Expanding Stamp */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center"
        animate={expand ? { scale: 6 } : { scale: 1 }}
        transition={{
          duration: 1,
          ease: [0.76, 0, 0.24, 1],
        }}>
        <motion.div
          className="relative w-[340px] h-[340px] bg-black flex items-center justify-center"
          style={{ clipPath }}>
          {/* Logo text fades WHILE scaling */}
          <motion.div
            className="text-center text-[#b8a47a]"
            initial={{ opacity: 1 }}
            animate={{ opacity: expand ? 0 : 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}>
            <div
              className="leading-[1.05] font-semibold"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Naskh Arabic", sans-serif',
              }}>
              <div className="text-[44px]">المعهد</div>
              <div className="text-[44px]">الملكي</div>
              <div className="text-[44px]">للفنون</div>
              <div className="text-[44px]">التقليدية</div>
            </div>

            <div className="mt-8 uppercase tracking-[0.18em] text-[12px]">
              <div>THE ROYAL INSTITUTE</div>
              <div>OF TRADITIONAL ARTS</div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Fullscreen New Content */}
      <AnimatePresence>
        {showNewContent && (
          <motion.div
            key="fullscreen"
            className="fixed inset-0 bg-black flex items-center justify-center text-[#b8a47a] z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}>
            <div className="text-center px-6">
              <h1 className="text-4xl font-semibold tracking-wide">Welcome to the Experience</h1>
              <p className="mt-4 max-w-xl text-sm opacity-80 leading-relaxed">
                The stamp expanded and the original logo faded during the zoom. Replace this with
                your hero content or routed page.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
