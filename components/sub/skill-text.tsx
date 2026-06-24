"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const SkillText = () => {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[7px] border border-[var(--border-accent)] bg-[rgba(9,23,33,0.36)]"
      >
        <SparklesIcon className="text-[var(--accent-hot)] mr-[10px] h-5 w-5" />
        <h1 className="Welcome-text text-[13px]">
          Shop by category
        </h1>
      </motion.div>

      <motion.div
        variants={slideInFromLeft(0.5)}
        className="text-[30px] text-white font-medium mt-[10px] text-center mb-[15px]"
      >
        Gear picks for every style of play.
      </motion.div>

      <motion.div
        variants={slideInFromRight(0.5)}
        className="cursive text-[20px] text-[var(--text-muted)] mb-10 mt-[10px] text-center"
      >
        From quick flick shooters to cozy creator setups.
      </motion.div>
    </div>
  );
};
