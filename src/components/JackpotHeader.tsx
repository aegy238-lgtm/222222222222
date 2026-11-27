import React from 'react';
import { toTenDigits } from '../utils/format';

interface JackpotHeaderProps {
  prizePool: number;
  userRankLabel: string;
  onToggleLeaderboard: () => void;
  isLeaderboardOpen: boolean;
}

export const JackpotHeader: React.FC<JackpotHeaderProps> = ({
  prizePool,
  userRankLabel,
  onToggleLeaderboard,
  isLeaderboardOpen,
}) => {
  const digits = toTenDigits(prizePool);

  return (
    <div className="relative mx-2 z-10">
      {/* Ornate rounded cream-gold top jackpot panel matching Screenshots 1 & 2 */}
      <div
        className="relative rounded-t-[20px] rounded-b-[6px] pt-2 pb-2 px-2.5 flex items-center gap-2 overflow-visible"
        style={{
          background: 'linear-gradient(180deg, #fff5c8 0%, #f8dc8c 38%, #f1cb71 78%, #d9a446 100%)',
          border: '2px solid #fff2ba',
          boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.85), 0 4px 10px rgba(0,0,0,0.45)',
        }}
      >
        {/* Left Podium Leaderboard Trigger (cropped from Screenshot 1!) */}
        <button
          type="button"
          onClick={onToggleLeaderboard}
          title={isLeaderboardOpen ? 'Return to Game Board' : 'View Daily Top 20 Leaderboard'}
          className="relative shrink-0 w-[68px] h-[56px] -mt-3 -mb-1 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-amber-400 rounded-lg"
        >
          <img
            src="/assets/game/podium.png?v=hd2"
            alt="Leaderboard Rank"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
          />
          {/* Dynamic user rank overlay when player climbs into Top 99 */}
          {userRankLabel !== '99+' && (
            <span className="absolute bottom-[5px] left-1/2 -translate-x-1/2 bg-[#fff9db] text-[#8a3310] text-[10px] font-black px-2 py-[0.5px] rounded-full leading-tight shadow-sm">
              {userRankLabel}
            </span>
          )}
        </button>

        {/* Right Recessed Dark-Emerald 10-Digit Odometer */}
        <div
          className="relative flex-1 rounded-full px-3 py-1.5 flex items-center justify-center"
          style={{
            background: 'linear-gradient(180deg, #0b4120 0%, #165e32 55%, #0d4522 100%)',
            border: '2px solid #fbe39b',
            boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.65), 0 1px 0 rgba(255,255,255,0.6)',
          }}
        >
          {/* Decorative gold coin accents tucked at bottom-left and bottom-right of odometer */}
          <div
            className="pointer-events-none absolute -left-1.5 -bottom-1.5 w-6 h-4 rounded-full opacity-95"
            style={{
              background: 'radial-gradient(circle at 40% 30%, #fff7b8, #f4b622 60%, #995c07 100%)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}
          />
          <div
            className="pointer-events-none absolute -right-1.5 -bottom-1.5 w-8 h-5 rounded-full opacity-95"
            style={{
              background: 'radial-gradient(circle at 40% 30%, #fff7b8, #f4b622 58%, #995c07 100%)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}
          />

          <div className="flex items-center justify-center gap-[3px] relative z-10">
            {digits.map((digit, idx) => {
              const isLeadingZero = idx === 0 && digit === '0';
              return (
                <div
                  key={idx}
                  className="digit-slot w-[20px] sm:w-[22px] h-[28px] rounded-[3px] flex items-center justify-center border border-[#1d5932]/60"
                >
                  <span
                    className={`font-arcade text-[20px] font-bold leading-none tabular-nums ${
                      isLeadingZero ? 'text-[#2b623f]' : 'text-[#f4f7f2]'
                    }`}
                  >
                    {digit}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle golden shelf bevel underneath jackpot header */}
      <div
        className="h-[10px] mx-1 rounded-b-[4px]"
        style={{
          background: 'linear-gradient(180deg, #9f6721 0%, #683f10 100%)',
          boxShadow: '0 3px 6px rgba(0,0,0,0.45)',
        }}
      />
    </div>
  );
};
