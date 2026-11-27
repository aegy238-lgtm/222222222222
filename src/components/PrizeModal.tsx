import React from 'react';
import { GAME_ITEMS, ITEM_BY_ID, PrizeOutcome } from '../types/game';
import { formatComma, formatCompact } from '../utils/format';
import { PrizeRibbonBanner } from './TreasureTitle';

interface PrizeModalProps {
  outcome: PrizeOutcome | null;
  secondsRemaining: number;
  onDismiss: () => void;
}

export const PrizeModal: React.FC<PrizeModalProps> = ({
  outcome,
  secondsRemaining,
  onDismiss,
}) => {
  if (!outcome) return null;

  const winningItem = ITEM_BY_ID[outcome.winningItemId];
  const isGrandFruits = outcome.type === 'ALL_FRUITS';
  const isGrandMeat = outcome.type === 'ALL_MEAT';
  const grandItems = isGrandFruits
    ? GAME_ITEMS.filter((i) => i.category === 'fruit')
    : isGrandMeat
      ? GAME_ITEMS.filter((i) => i.category === 'meat')
      : [];

  const statusHeadline =
    outcome.userPlayAmount === 0
      ? "Didn't played this round"
      : outcome.userWinnings > 0
        ? `Congratulations! +${formatComma(outcome.userWinnings)}`
        : 'Better luck next round';

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-black/58"
      onClick={onDismiss}
    >
      {/* Faceted Emerald Prize Sheet matching Screenshot 4 */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-prize-pop bg-faceted-emerald relative w-full rounded-t-[26px] pt-2 pb-6 px-5 shadow-[0_-10px_35px_rgba(0,0,0,0.8)] border-t-2 border-[#3ec762]/55"
      >
        {/* Top Arched Golden PRIZE Banner */}
        <PrizeRibbonBanner />

        {/* Top-Right Circular Countdown Badge (matches the "2" circle in Screenshot 4) */}
        <button
          type="button"
          onClick={onDismiss}
          title="Dismiss"
          className="absolute top-3.5 right-3.5 w-[28px] h-[28px] rounded-full bg-[#136c2c]/85 border border-[#49ad63]/50 text-[#e4f7e4] text-[13px] font-bold flex items-center justify-center tabular-nums cursor-pointer hover:brightness-110"
        >
          {Math.max(1, secondsRemaining)}
        </button>

        {/* Central Winning Icon Showcase with Sparkles */}
        <div className="relative flex flex-col items-center justify-center mt-2 mb-3">
          {/* Soft radiant glow behind winning sprite */}
          <div
            className="pointer-events-none absolute w-[150px] h-[150px] rounded-full blur-2xl opacity-50"
            style={{
              background:
                'radial-gradient(circle, rgba(255,244,165,0.75) 0%, rgba(45,212,100,0.2) 60%, transparent 100%)',
            }}
          />

          {/* 4-point sparkles matching Screenshot 4 */}
          <svg
            viewBox="0 0 24 24"
            className="animate-sparkle pointer-events-none absolute left-[24%] top-4 w-5 h-5 text-[#fffde3]"
            fill="currentColor"
          >
            <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-sparkle pointer-events-none absolute right-[25%] bottom-6 w-3.5 h-3.5 text-[#fffde3]"
            style={{ animationDelay: '0.6s' }}
            fill="currentColor"
          >
            <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
          </svg>
          <span className="pointer-events-none absolute right-[23%] top-6 w-2 h-2 rounded-full bg-[#fffde3] opacity-90" />
          <span className="pointer-events-none absolute left-[34%] top-0 w-1.5 h-1.5 rounded-full bg-[#fffde3] opacity-75" />

          {grandItems.length > 0 ? (
            <div className="relative z-10 flex flex-col items-center">
              <div className="text-[13px] font-black tracking-wider text-[#ffe97d] uppercase mb-1.5 drop-shadow">
                {isGrandFruits ? 'ALL FRUITS GRAND PRIZE!' : 'ALL MEAT GRAND PRIZE!'}
              </div>
              <div className="flex items-center justify-center gap-2">
                {grandItems.map((it) => (
                  <img
                    key={it.id}
                    src={it.icon}
                    alt={it.name}
                    referrerPolicy="no-referrer"
                    className="w-[56px] h-[56px] object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
                  />
                ))}
              </div>
              <span className="mt-2 text-[14px] font-bold text-[#e2f5df] tabular-nums">
                Grand Pool Bonus
              </span>
            </div>
          ) : (
            <div className="relative z-10 flex flex-col items-center">
              <img
                src={winningItem.icon}
                alt={winningItem.name}
                referrerPolicy="no-referrer"
                className="w-[96px] h-[96px] object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.5)]"
              />
              <span className="mt-1.5 text-[14px] font-semibold text-[#c9e6c7] tabular-nums">
                x {outcome.multiplier}
              </span>
            </div>
          )}
        </div>

        {/* Status Message matching Screenshot 4 */}
        <div
          className={`text-center text-[15.5px] font-bold mb-3.5 ${
            outcome.userWinnings > 0 ? 'text-[#ffe666]' : 'text-[#f4fbf3]'
          }`}
        >
          {statusHeadline}
        </div>

        {/* Your Winnings | Your Play Amount Row */}
        <div className="flex items-center justify-between px-2 mb-4 text-[13.5px] font-semibold text-[#c0e2bc] tabular-nums">
          <div className="flex-1 text-center">
            Your Winnings:{' '}
            <span className="text-[#f2ff7d] font-bold">
              {formatComma(outcome.userWinnings)}
            </span>
          </div>
          <div className="w-[1px] h-3.5 bg-[#469d5c]/60" />
          <div className="flex-1 text-center">
            Your Play Amount:{' '}
            <span className="text-[#f2ff7d] font-bold">
              {formatComma(outcome.userPlayAmount)}
            </span>
          </div>
        </div>

        {/* Bottom Translucent Green Winner Strip matching Screenshot 4 */}
        <div
          className="rounded-[12px] px-4 py-2.5 flex items-center justify-between gap-2.5"
          style={{
            background: 'rgba(65, 165, 92, 0.42)',
            border: '1px solid rgba(114, 212, 137, 0.3)',
          }}
        >
          <span className="text-[13px] font-semibold text-[#cbe9ca] shrink-0">
            Winner
          </span>
          <div className="w-[1px] h-5 bg-[#7fd393]/35 shrink-0" />
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <img
              src={outcome.topWinnerAvatar}
              alt={outcome.topWinnerName}
              referrerPolicy="no-referrer"
              className="w-[42px] h-[42px] rounded-full object-cover border-2 border-white/75 shrink-0 shadow"
            />
            <span className="text-[13.5px] font-bold text-white truncate">
              {outcome.topWinnerName}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <img
              src="/assets/game/coin.png?v=hd2"
              alt="Coins"
              referrerPolicy="no-referrer"
              className="w-[20px] h-[20px] object-contain"
            />
            <span className="text-[14px] font-extrabold text-[#e8f8e6] tabular-nums">
              {formatCompact(outcome.topWinnerAmount)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
