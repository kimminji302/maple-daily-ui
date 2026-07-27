"use client";

import { useState } from "react";
import { BackgroundDecor } from "@/components/BackgroundDecor";
import { CharacterCard } from "@/components/CharacterCard";
import { DailyChecklistCard } from "@/components/DailyChecklistCard";
import { EventPopup } from "@/components/EventPopup";
import { TabBar } from "@/components/TabBar";
import { SparkleIcon } from "@/components/icons";

export default function Home() {
  const [eventOpen, setEventOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen justify-center px-3 py-5 sm:py-8">
      <BackgroundDecor />

      <main className="flex w-full max-w-sm flex-col gap-4">
        <header className="text-center">
          <p className="title-stroke font-title text-3xl text-white drop-shadow-sm">
            메이플 데일리
          </p>
          <p className="text-xs text-white/90">
            매일 챙기는 보스·이벤트 컴패니언
          </p>
        </header>

        <CharacterCard
          name="루나벨"
          job="아크메이지(불,독)"
          level={272}
          world="레드"
          meso="1.2억"
          expPercent={64}
        />

        <button
          type="button"
          onClick={() => setEventOpen(true)}
          className="wood-panel relative flex items-center justify-between overflow-hidden rounded-3xl bg-gradient-to-r from-maple-pink to-maple-gold px-4 py-3 text-left transition-transform active:scale-[0.98]"
        >
          <span>
            <span className="block font-title text-lg text-white title-stroke">
              출석 럭키박스 열기
            </span>
            <span className="block text-xs text-white/90">
              오늘의 보상이 도착했어요!
            </span>
          </span>
          <SparkleIcon className="size-9 shrink-0 animate-sparkle-pop" />
        </button>

        <DailyChecklistCard />

        <div className="sticky bottom-3 mt-2">
          <TabBar onEventClick={() => setEventOpen(true)} />
        </div>
      </main>

      <EventPopup open={eventOpen} onClose={() => setEventOpen(false)} />
    </div>
  );
}
