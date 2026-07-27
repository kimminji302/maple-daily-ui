"use client";

import { useState } from "react";
import { BookIcon, GiftIcon, HomeIcon, UsersIcon } from "@/components/icons";

const TABS = [
  { id: "home", label: "홈", Icon: HomeIcon },
  { id: "event", label: "이벤트", Icon: GiftIcon },
  { id: "party", label: "파티찾기", Icon: UsersIcon },
  { id: "dex", label: "도감", Icon: BookIcon },
] as const;

export function TabBar({ onEventClick }: { onEventClick: () => void }) {
  const [active, setActive] = useState<string>("home");

  return (
    <nav className="wood-panel rounded-full bg-maple-parchment px-2 py-2 flex items-center justify-between gap-1">
      {TABS.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => {
              setActive(id);
              if (id === "event") onEventClick();
            }}
            className={`flex-1 flex flex-col items-center gap-0.5 rounded-full py-1.5 transition-transform active:scale-90 ${
              isActive ? "text-maple-gold-dark" : "text-maple-wood-dark/50"
            }`}
          >
            <Icon className={`size-6 ${isActive ? "scale-110" : ""} transition-transform`} />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
