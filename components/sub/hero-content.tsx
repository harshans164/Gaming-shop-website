"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Link from "next/link";

import {
  slideInFromLeft,
  slideInFromTop,
} from "@/lib/motion";
import { LINKS } from "@/constants";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex items-center justify-center px-6 md:px-20 mt-32 md:mt-40 w-full z-[20]"
    >
      <div className="h-full w-full max-w-5xl flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[10px] border border-[var(--border-accent)] bg-[rgba(9,23,33,0.36)]"
        >
          <SparklesIcon className="text-[var(--accent-hot)] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            Cosmic gaming accessories for elite setups
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-4xl md:text-6xl font-bold text-white max-w-[700px] w-auto h-auto"
        >
          <span>
            Upgrade your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8a3d] via-[#ffd36f] to-[#7de2d1]">
              battle station
            </span>{" "}
            with gear built for ranked nights.
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-[var(--text-muted)] my-5 max-w-[640px]"
        >
          Orbital Arcade curates premium mice, keyboards, headsets, and
          creator accessories for players who want sharper reactions, cleaner
          desks, and a setup that looks as good as it performs.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href={LINKS.primaryCta}
            className="py-3 px-6 button-primary text-center text-white cursor-pointer rounded-lg max-w-[220px]"
          >
            Explore Drops
          </Link>
          <Link
            href={LINKS.secondaryCta}
            className="py-3 px-6 text-center text-[var(--text-main)] cursor-pointer rounded-lg max-w-[220px] border border-[var(--border-soft)] bg-[rgba(9,23,33,0.52)]"
          >
            Build Your Loadout
          </Link>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(1.2)}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[720px] mt-4"
        >
          {[
            { label: "48h", value: "Fast dispatch" },
            { label: "2yr", value: "Select warranties" },
            { label: "RGB", value: "Desk-ready kits" },
            { label: "24/7", value: "Community support" },
          ].map((stat) => (
            <div
              key={stat.value}
              className="rounded-2xl border border-[var(--border-soft)] bg-[rgba(10,24,35,0.7)] px-4 py-3 backdrop-blur-sm shadow-[0_14px_26px_rgba(1,8,14,0.16)]"
            >
              <div className="text-xl font-semibold text-white">{stat.label}</div>
              <div className="text-sm text-[var(--text-muted)]">{stat.value}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
