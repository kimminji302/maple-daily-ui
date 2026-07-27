"use client";

import { useState } from "react";
import { CheckIcon, GiftIcon, SparkleIcon, StarIcon, TicketIcon, TowerIcon } from "@/components/icons";

type ChecklistItem = {
  id: string;
  label: string;
  hint: string;
  Icon: (props: { className?: string }) => React.ReactElement;
};

const ITEMS: ChecklistItem[] = [
  { id: "boss", label: "보스 입장권 사용", hint: "주간 3/5", Icon: TicketIcon },
  { id: "muteung", label: "무릉도장 도전", hint: "일일 1회", Icon: TowerIcon },
  { id: "kerbie", label: "커비 우편함 확인", hint: "코인 파밍", Icon: GiftIcon },
  { id: "star", label: "오늘의 별빛 출석", hint: "연속 12일", Icon: StarIcon },
];

export function DailyChecklistCard() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const doneCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="wood-panel rounded-3xl bg-maple-cream p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-title text-lg text-maple-wood-dark">오늘의 데일리</h3>
        <span className="text-xs font-title text-maple-gold-dark bg-maple-parchment px-3 py-1 rounded-full border-2 border-maple-wood-dark/30">
          {doneCount}/{ITEMS.length} 완료
        </span>
      </div>

      <ul className="flex flex-col gap-2">
        {ITEMS.map(({ id, label, hint, Icon }) => {
          const isDone = !!checked[id];
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() =>
                  setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
                className={`w-full flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 transition-colors ${
                  isDone
                    ? "bg-maple-leaf/20 border-maple-leaf"
                    : "bg-white/60 border-maple-wood-dark/20 hover:bg-white"
                }`}
              >
                <Icon className="size-8 shrink-0" />
                <span className="flex-1 text-left">
                  <span
                    className={`block text-sm font-medium ${
                      isDone ? "text-maple-wood-dark/50 line-through" : "text-maple-wood-dark"
                    }`}
                  >
                    {label}
                  </span>
                  <span className="block text-[11px] text-maple-wood-dark/60">{hint}</span>
                </span>

                <span className="relative size-8 shrink-0 flex items-center justify-center">
                  {isDone ? (
                    <>
                      <CheckIcon className="size-8 animate-bounce-in" />
                      <SparkleIcon className="absolute -top-1 -right-1 size-4 animate-sparkle-pop" />
                    </>
                  ) : (
                    <span className="size-6 rounded-full border-2 border-maple-wood-dark/30" />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
