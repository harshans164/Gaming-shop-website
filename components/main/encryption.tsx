"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { slideInFromTop } from "@/lib/motion";
import { LOADOUT_FEATURES } from "@/constants";

export const Encryption = () => {
  return (
    <section
      id="loadout"
      className="flex flex-row relative items-center justify-center min-h-screen w-full h-full -z-20 px-6"
    >
      <div className="absolute w-auto h-auto top-0 z-[5]">
        <motion.div
          variants={slideInFromTop}
          className="text-[32px] md:text-[40px] font-medium text-center text-[var(--text-main)]"
        >
          Launch-ready{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8a3d] via-[#ffd36f] to-[#7de2d1]">
            loadouts
          </span>{" "}
          for every play style.
        </motion.div>
      </div>

      <div className="flex flex-col items-center justify-center translate-y-[-50px] absolute z-[20] w-auto h-auto">
        <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
          <Image
            src="/lock-top.png"
            alt="floating accent"
            width={50}
            height={50}
            className="translate-y-5 transition-all duration-200 group-hover:translate-y-11"
          />
          <Image
            src="/lock-main.png"
            alt="Lock main"
            width={70}
            height={70}
            className="z-10"
          />
        </div>

        <div className="Welcome-box px-[15px] py-[4px] z-[20] border my-[20px] border-[var(--border-accent)] bg-[rgba(9,23,33,0.36)] opacity-[0.95]">
          <h1 className="Welcome-text text-[12px]">Curated setup advantages</h1>
        </div>
      </div>

      <div className="absolute z-[20] bottom-[20px] px-[5px] w-full max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LOADOUT_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-[var(--border-soft)] bg-[rgba(8,18,27,0.72)] px-5 py-5 text-center backdrop-blur-md shadow-[0_14px_36px_rgba(1,8,14,0.18)]"
            >
              <h3 className="text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full flex items-start justify-center absolute">
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="none"
          className="w-full h-auto"
        >
          <source src="/videos/encryption-bg.webm" type="video/webm" />
        </video>
      </div>
    </section>
  );
};
