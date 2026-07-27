import { CoinIcon, SwordIcon } from "@/components/icons";

type CharacterCardProps = {
  name: string;
  job: string;
  level: number;
  world: string;
  meso: string;
  expPercent: number;
};

export function CharacterCard({
  name,
  job,
  level,
  world,
  meso,
  expPercent,
}: CharacterCardProps) {
  return (
    <div className="wood-panel rounded-3xl bg-maple-parchment p-4 flex gap-4 items-center">
      <div className="relative shrink-0">
        <div className="size-20 rounded-2xl bg-gradient-to-b from-maple-sky to-white border-4 border-maple-wood flex items-center justify-center">
          <SwordIcon className="size-10" />
        </div>
        <span className="absolute -bottom-2 -right-2 bg-maple-gold border-2 border-maple-wood-dark rounded-full size-9 flex items-center justify-center font-title text-sm text-maple-wood-dark">
          {level}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h2 className="font-title text-xl text-maple-wood-dark truncate">
            {name}
          </h2>
          <span className="text-xs text-maple-wood-dark/70 shrink-0">
            {job} · {world}
          </span>
        </div>

        <div className="mt-2 h-3 rounded-full bg-white/70 border-2 border-maple-wood-dark/40 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-maple-leaf to-maple-sky transition-[width] duration-700"
            style={{ width: `${expPercent}%` }}
          />
        </div>
        <div className="mt-1 flex items-center justify-between text-[11px] text-maple-wood-dark/70">
          <span>EXP {expPercent}%</span>
          <span className="flex items-center gap-1">
            <CoinIcon className="size-4" />
            {meso}
          </span>
        </div>
      </div>
    </div>
  );
}
