import { SkillText } from "@/components/sub/skill-text";

import { SHOP_HIGHLIGHTS } from "@/constants";

export const Skills = () => {
  return (
    <section
      id="gear"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20 px-6"
    >
      <SkillText />

      <div className="grid w-full max-w-6xl grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
        {SHOP_HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-[var(--border-soft)] bg-[rgba(10,24,35,0.78)] px-6 py-8 backdrop-blur-md shadow-[0_0_40px_rgba(5,16,24,0.28)]"
          >
            <div className="mb-5 inline-flex rounded-full border border-[var(--border-accent)] bg-[rgba(255,138,61,0.08)] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#ffd36f]">
              {item.badge}
            </div>
            <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
            <p className="mt-4 text-[var(--text-muted)] leading-7">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid w-full max-w-6xl grid-cols-1 md:grid-cols-3 gap-4 text-center">
        {[
          "Competitive picks tuned for FPS, MMO, and racing players.",
          "Creator-focused bundles for streamers, casters, and content teams.",
          "Limited seasonal drops with colorways inspired by deep-space visuals.",
        ].map((note) => (
          <div
            key={note}
            className="rounded-2xl border border-[var(--border-soft)] bg-[rgba(8,18,27,0.52)] px-5 py-4 text-sm text-[var(--text-muted)]"
          >
            {note}
          </div>
        ))}
      </div>

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="none"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};
