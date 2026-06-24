import Link from "next/link";

import { FOOTER_DATA } from "@/constants";

export const Footer = () => {
  return (
    <div className="w-full h-full bg-transparent text-[var(--text-muted)] shadow-lg p-[15px] border-t border-[var(--border-soft)]">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        <div className="w-full h-full flex flex-row items-center justify-around flex-wrap">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] h-auto flex flex-col items-center justify-start"
            >
              <h3 className="font-bold text-[16px] text-[var(--text-main)]">{column.title}</h3>
              {column.data.map((item) => {
                const Icon = "icon" in item ? item.icon : null;

                return (
                  <Link
                    key={`${column.title}-${item.name}`}
                    href={item.link}
                    className="flex flex-row items-center my-[15px] hover:text-[var(--accent-warm)] transition"
                  >
                    {Icon && <Icon />}
                    <span className="text-[15px] ml-[6px]">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mb-[20px] text-[15px] text-center">
          &copy; Orbital Arcade {new Date().getFullYear()}.
          Premium gaming accessories for mission-ready setups.
        </div>
      </div>
    </div>
  );
};
