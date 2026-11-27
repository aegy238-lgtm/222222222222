import React from 'react';
import { GAME_ITEMS, GamePhase, ItemId } from '../types/game';
import { formatCompact } from '../utils/format';

interface GameBoardProps {
  phase: GamePhase;
  timeLeft: number;
  bets: Partial<Record<ItemId, number>>;
  activeSpinItemId: ItemId | null;
  highlightedGrandCategory: 'fruit' | 'meat' | null;
  lastBetItemId: ItemId | null;
  onPlaceBet: (itemId: ItemId) => void;
  onSpinNow: () => void;
}

// 12 LED marquee bulbs around the perimeter of the center timer box
const LED_POSITIONS = [
  { top: '3px', left: '6%' },
  { top: '3px', left: '35%' },
  { top: '3px', left: '65%' },
  { top: '3px', left: '94%' },
  { top: '35%', left: '96%' },
  { top: '65%', left: '96%' },
  { top: '95%', left: '94%' },
  { top: '95%', left: '65%' },
  { top: '95%', left: '35%' },
  { top: '95%', left: '6%' },
  { top: '65%', left: '4%' },
  { top: '35%', left: '4%' },
];

export const GameBoard: React.FC<GameBoardProps> = ({
  phase,
  timeLeft,
  bets,
  activeSpinItemId,
  highlightedGrandCategory,
  lastBetItemId,
  onPlaceBet,
  onSpinNow,
}) => {
  // Build 9 grid slots (0..8), with slot 4 being the center red countdown timer
  const gridSlots = Array.from({ length: 9 }, (_, idx) => {
    if (idx === 4) return null;
    return GAME_ITEMS.find((it) => it.gridIndex === idx) ?? null;
  });

  const formattedTime = String(Math.max(0, timeLeft)).padStart(2, '0');
  const isUrgent = phase === 'SELECTING' && timeLeft <= 5 && timeLeft > 0;

  return (
    <div className="relative mx-3.5">
      {/* Golden vertical cabinet frame surrounding the deep green felt arena */}
      <div className="cabinet-gold-frame rounded-[14px] p-[9px] pb-[7px]">
        {/* Deep Emerald Felt Arena */}
        <div
          className="rounded-[12px] p-2.5 pb-1.5 relative overflow-hidden"
          style={{
            background: 'radial-gradient(circle at 50% 45%, #075925 0%, #043e19 72%, #022b11 100%)',
            boxShadow: 'inset 0 3px 10px rgba(0,0,0,0.65)',
          }}
        >
          {/* 3x3 Grid */}
          <div className="grid grid-cols-3 gap-[7px]">
            {gridSlots.map((item, slotIdx) => {
              if (slotIdx === 4 || !item) {
                // CENTER COUNTDOWN TIMER BOX
                return (
                  <button
                    key="center-timer"
                    type="button"
                    onClick={phase === 'SELECTING' ? onSpinNow : undefined}
                    title={phase === 'SELECTING' ? 'Click to spin immediately' : 'Spinning...'}
                    className={`timer-marquee-frame relative aspect-[1.08/1] rounded-[11px] p-[9px] flex items-center justify-center cursor-pointer transition-transform ${
                      phase === 'SELECTING' ? 'active:scale-[0.97]' : ''
                    }`}
                  >
                    {/* Animated chasing LED bulbs around perimeter */}
                    {LED_POSITIONS.map((pos, i) => (
                      <span
                        key={i}
                        className="animate-led pointer-events-none absolute w-[5px] h-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e9fff0]"
                        style={{
                          top: pos.top,
                          left: pos.left,
                          animationDelay: `${(i % 4) * 0.22}s`,
                          boxShadow: '0 0 6px 1.5px #a7ffcb',
                        }}
                      />
                    ))}

                    {/* Inner deep red countdown display */}
                    <div className="timer-box-red w-full h-full rounded-[6px] flex flex-col items-center justify-center px-1 border border-[#2b0305]/70">
                      <span
                        className={`font-arcade font-extrabold leading-none tabular-nums tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] ${
                          isUrgent
                            ? 'text-[44px] text-[#ffe169] animate-pulse'
                            : 'text-[44px] text-[#f5df8c]'
                        }`}
                      >
                        {phase === 'SELECTING' ? formattedTime : '00'}
                      </span>
                      <span className="text-[11px] font-semibold text-[#f8f3e3] tracking-wide mt-0.5 whitespace-nowrap">
                        {phase === 'SPINNING' ? 'Spinning...' : 'Select Time'}
                      </span>
                    </div>
                  </button>
                );
              }

              const itemBet = bets[item.id] ?? 0;
              const isHighlighted =
                activeSpinItemId === item.id ||
                (highlightedGrandCategory !== null && item.category === highlightedGrandCategory);
              const isJustTapped = lastBetItemId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={phase !== 'SELECTING'}
                  onClick={() => onPlaceBet(item.id)}
                  className={`relative aspect-[1.08/1] rounded-[11px] flex flex-col items-center justify-between pt-1.5 pb-1 px-1 transition-all duration-100 select-none ${
                    isHighlighted ? 'tile-amber-active z-10' : 'tile-amber'
                  } ${
                    phase === 'SELECTING'
                      ? 'cursor-pointer hover:brightness-105 active:scale-[0.95]'
                      : 'cursor-default'
                  } ${isJustTapped ? 'scale-[0.96]' : ''}`}
                >
                  {/* Player Bet Badge on tile when user placed chips */}
                  {itemBet > 0 && (
                    <div
                      className="absolute top-1 right-1 z-20 px-1.5 py-[1px] rounded-[5px] text-[10px] font-extrabold text-[#fff9d6] tabular-nums leading-tight flex items-center gap-0.5 shadow-md"
                      style={{
                        background: 'linear-gradient(180deg, #127834 0%, #094a1f 100%)',
                        border: '1px solid #8ef0a8',
                      }}
                    >
                      <img
                        src="/assets/game/coin.png?v=hd2"
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-2.5 h-2.5 object-contain"
                      />
                      <span>{formatCompact(itemBet)}</span>
                    </div>
                  )}

                  {/* Cropped Original Fruit / Meat Sprite */}
                  <div className="flex-1 w-full flex items-center justify-center overflow-hidden px-1">
                    <img
                      src={item.icon}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className={`max-h-[62px] max-w-[78%] object-contain drop-shadow-[0_3px_4px_rgba(68,22,4,0.45)] transition-transform duration-150 ${
                        isHighlighted ? 'scale-110' : ''
                      }`}
                    />
                  </div>

                  {/* Multiplier Label matching Screenshot 1 (dark crisp bold text) */}
                  <span className="text-[15px] font-extrabold text-[#1e0b02] leading-tight tracking-tight tabular-nums">
                    x {item.multiplier}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Instruction subtitle inside bottom of green felt */}
          <div className="text-center text-[10.5px] font-medium text-[#b8d8bd] tracking-tight pt-1.5 pb-0.5">
            Select Play Amount -&gt; Select Play Option (Fruits/Meat)
          </div>
        </div>
      </div>
    </div>
  );
};
