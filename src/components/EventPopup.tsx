"use client";

import { useState } from "react";
import { CoinIcon, GiftIcon, SparkleIcon, StarIcon } from "@/components/icons";

const REWARDS = ["메소 주머니 x3", "빛나는 큐브 x1", "스타포스 강화권 x2"];

export function EventPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);

  if (!open) return null;

  const reward = pickedIndex === null ? null : REWARDS[pickedIndex];

  const handleClose = () => {
    setPickedIndex(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-maple-ink/50 p-4"
      onClick={handleClose}
    >
      <div
        className="wood-panel animate-bounce-in relative w-full max-w-sm rounded-3xl bg-maple-cream p-5 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="닫기"
          className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full border-2 border-maple-wood-dark/30 bg-white/70 text-maple-wood-dark"
        >
          ✕
        </button>

        <div className="relative mx-auto mb-2 w-fit rounded-2xl border-4 border-maple-wood bg-gradient-to-b from-maple-gold to-maple-gold-dark px-6 py-2">
          <StarIcon className="absolute -left-4 -top-4 size-8 animate-sparkle-pop" />
          <StarIcon className="absolute -right-4 -top-3 size-6 animate-sparkle-pop" />
          <h2 className="title-stroke font-title text-2xl text-white">
            출석 럭키박스
          </h2>
        </div>

        <p className="mb-4 text-sm text-maple-wood-dark/80">
          오늘의 출석 보상! 상자를 하나 골라보세요.
        </p>

        {reward === null ? (
          <div className="grid grid-cols-3 gap-3">
            {REWARDS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPickedIndex(i)}
                className="flex flex-col items-center gap-1 rounded-2xl border-2 border-maple-wood-dark/20 bg-white/60 py-4 transition-transform hover:-translate-y-1 active:scale-95"
              >
                <GiftIcon className="size-12" />
                <span className="text-xs font-medium text-maple-wood-dark/70">
                  상자 {i + 1}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-2">
            <div className="relative">
              <CoinIcon className="size-20 animate-bounce-in" />
              <SparkleIcon className="absolute -left-3 -top-2 size-6 animate-sparkle-pop" />
              <SparkleIcon className="absolute -right-4 top-1 size-5 animate-sparkle-pop [animation-delay:150ms]" />
            </div>
            <p className="font-title text-lg text-maple-wood-dark">{reward}</p>
            <p className="text-xs text-maple-wood-dark/60">획득 완료!</p>

            <button
              type="button"
              onClick={handleClose}
              className="wood-panel mt-2 rounded-full bg-maple-gold px-8 py-2 font-title text-maple-wood-dark transition-transform active:translate-y-1 active:shadow-none"
            >
              받기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
