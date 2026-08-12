import React from "react";
import { motion } from "framer-motion";

export default function RoyalInstituteFullscreenZoom() {
  const clipPath = `polygon(
    6% 0%, 10% 4%, 14% 0%, 18% 4%, 22% 0%, 26% 4%, 30% 0%, 34% 4%, 38% 0%, 42% 4%, 46% 0%, 50% 4%, 54% 0%, 58% 4%, 62% 0%, 66% 4%, 70% 0%, 74% 4%, 78% 0%, 82% 4%, 86% 0%, 90% 4%, 94% 0%,
    100% 6%, 96% 10%, 100% 14%, 96% 18%, 100% 22%, 96% 26%, 100% 30%, 96% 34%, 100% 38%, 96% 42%, 100% 46%, 96% 50%, 100% 54%, 96% 58%, 100% 62%, 96% 66%, 100% 70%, 96% 74%, 100% 78%, 96% 82%, 100% 86%, 96% 90%, 100% 94%,
    94% 100%, 90% 96%, 86% 100%, 82% 96%, 78% 100%, 74% 96%, 70% 100%, 66% 96%, 62% 100%, 58% 96%, 54% 100%, 50% 96%, 46% 100%, 42% 96%, 38% 100%, 34% 96%, 30% 100%, 26% 96%, 22% 100%, 18% 96%, 14% 100%, 10% 96%, 6% 100%,
    0% 94%, 4% 90%, 0% 86%, 4% 82%, 0% 78%, 4% 74%, 0% 70%, 4% 66%, 0% 62%, 4% 58%, 0% 54%, 4% 50%, 0% 46%, 4% 42%, 0% 38%, 4% 34%, 0% 30%, 4% 26%, 0% 22%, 4% 18%, 0% 14%, 4% 10%, 0% 6%
  )`;

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <img src="/gg.jpg" alt="Kuwait" className="absolute inset-0 w-full h-full object-cover" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Centered Stamp */}
      <motion.div className="absolute inset-0 flex items-center justify-center z-10">
        <motion.div
          className="w-[340px] h-[340px] bg-[#f2f0e8] flex items-center justify-center shadow-2xl"
          style={{
            clipPath,
            boxShadow: "0 30px 60px rgba(0,0,0,0.45), 0 10px 20px rgba(0,0,0,0.3)",
          }}>
          <motion.div className="text-center text-black">
            <div
              className="leading-[1.05] font-semibold"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Naskh Arabic", sans-serif',
              }}>
              <div className="text-[44px]">كل عــام</div>
              <div className="text-[44px]">والكويت</div>
              <div className="text-[44px]">وأهلــــها</div>
              <div className="text-[44px]">بخيـــــــــر</div>
            </div>

            <div className="mt-8 uppercase tracking-[0.18em] text-[12px]">
              <div>Happy National and</div>
              <div>Liberation Day</div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
