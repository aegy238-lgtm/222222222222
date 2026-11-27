import React, { useEffect, useState } from 'react';
import {
  LeaderboardEntry,
  TODAY_LEADERBOARD,
  YESTERDAY_LEADERBOARD,
} from '../types/game';
import { formatComma, formatCompact, formatCountdownToUtcMidnight } from '../utils/format';

interface LeaderboardViewProps {
  userPlayCoins: number;
  userBonusEstimate: number;
  userRankLabel: string;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  userPlayCoins,
  userBonusEstimate,
  userRankLabel,
}) => {
  const [selectedDay, setSelectedDay] = useState<'today' | 'yesterday'>('today');
  const [resetClock, setResetClock] = useState<string>(formatCountdownToUtcMidnight());

  useEffect(() => {
    const id = window.setInterval(() => {
      setResetClock(formatCountdownToUtcMidnight());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const entries: LeaderboardEntry[] =
    selectedDay === 'today' ? TODAY_LEADERBOARD : YESTERDAY_LEADERBOARD;

  return (
    <div className="relative mx-2.5 flex-1 flex flex-col pb-3 min-h-0">
      {/* Golden Frame Container matching Screenshot 2 */}
      <div
        className="relative flex-1 rounded-[14px] p-2.5 pb-3 flex flex-col gap-2.5 min-h-0 overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #fae8a8 0%, #f1cf7a 32%, #e6aa58 68%, #ef8f43 100%)',
          boxShadow: 'inset 0 2px 3px rgba(255,255,240,0.85), 0 8px 24px rgba(0,0,0,0.55)',
        }}
      >
        {/* Tiny upward golden pointer caret under the jackpot odometer */}
        <div
          className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#fae8a8]"
        />

        {/* Prize Distribution Table (2 rows x 3 columns) */}
        <div
          className="rounded-[9px] overflow-hidden border border-[#5ba36d]/50 shrink-0"
          style={{
            background: 'linear-gradient(180deg, #0b5122 0%, #073c18 100%)',
          }}
        >
          <div className="grid grid-cols-3 divide-x divide-[#2d7a45]/60 border-b border-[#2d7a45]/60 text-center text-[12px] font-semibold text-[#eaf5e4] py-2">
            <div>Top1=40%</div>
            <div>Top2=20%</div>
            <div>Top3=10%</div>
          </div>
          <div className="grid grid-cols-3 divide-x divide-[#2d7a45]/60 text-center text-[11.5px] font-semibold text-[#eaf5e4] py-2">
            <div>Top4~5=5%</div>
            <div>Top6~10=2%</div>
            <div>Top11~20=1%</div>
          </div>
        </div>

        {/* Main Dark Emerald Leaderboard Box */}
        <div
          className="flex-1 rounded-[12px] p-2.5 pb-2 flex flex-col min-h-0 relative overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #06491d 0%, #043615 100%)',
            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.45)',
          }}
        >
          {/* Reset Timer & Subtitle */}
          <div className="text-center shrink-0 mb-2">
            <div className="text-[14.5px] font-bold text-[#e6844b] tabular-nums tracking-wide">
              Reset: {resetClock}
            </div>
            <div className="text-[11px] font-medium text-[#d7ead5] leading-[1.35] mt-1">
              <div>The prize pool grows with every game</div>
              <div>Daily Top 20 share the pool proportionally at 23:59 (UTC)</div>
            </div>
          </div>

          {/* Column Headers */}
          <div className="grid grid-cols-[54px_1fr_76px_74px] items-center text-[12px] font-semibold text-[#d3a757] px-1.5 pb-1.5 shrink-0">
            <span>Ranking</span>
            <span className="pl-2">Player</span>
            <span className="text-center">Play coins</span>
            <span className="text-center">Bonus</span>
          </div>

          {/* Scrollable Top 20 Player Rows */}
          <div className="flex-1 overflow-y-auto custom-scroll flex flex-col gap-1.5 pr-0.5 pb-1 min-h-0">
            {entries.map((entry) => {
              const rowClass =
                entry.rank === 1
                  ? 'rank-row-1 text-[#2c1506]'
                  : entry.rank === 2
                    ? 'rank-row-2 text-[#162738]'
                    : entry.rank === 3
                      ? 'rank-row-3 text-[#2f150d]'
                      : 'bg-[#093d1a] text-[#e5f4e4] border border-[#1d6233]/40';

              const ribbonColor =
                entry.rank === 1
                  ? 'linear-gradient(135deg, #d63616 0%, #8e1103 100%)'
                  : entry.rank === 2
                    ? 'linear-gradient(135deg, #64849d 0%, #3d5a70 100%)'
                    : entry.rank === 3
                      ? 'linear-gradient(135deg, #a66253 0%, #753b2f 100%)'
                      : 'transparent';

              return (
                <div
                  key={`${selectedDay}-${entry.rank}`}
                  className={`relative rounded-[7px] min-h-[48px] grid grid-cols-[50px_1fr_74px_72px] items-center overflow-hidden shadow-sm ${rowClass}`}
                >
                  {/* Angled Rank Ribbon matching Screenshot 2 */}
                  <div
                    className="h-full flex items-center justify-center font-extrabold text-[20px] tabular-nums pr-2"
                    style={
                      entry.rank <= 3
                        ? {
                            background: ribbonColor,
                            clipPath: 'polygon(0 0, 74% 0, 100% 50%, 74% 100%, 0 100%)',
                            color: entry.rank === 3 ? '#f3b7a0' : '#ffffff',
                          }
                        : undefined
                    }
                  >
                    {entry.rank}
                  </div>

                  {/* Player Avatar + Name */}
                  <div className="flex items-center gap-2 min-w-0 pl-1 pr-1">
                    <img
                      src={entry.avatar}
                      alt={entry.name}
                      referrerPolicy="no-referrer"
                      className="w-[34px] h-[34px] rounded-full object-cover shrink-0 border border-white/50 shadow-sm"
                    />
                    <span className="text-[12.5px] font-bold truncate">
                      {entry.name}
                    </span>
                  </div>

                  {/* Play Coins */}
                  <div className="flex items-center justify-center gap-1 text-[12px] font-bold tabular-nums">
                    <img
                      src="/assets/game/coin.png?v=hd2"
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-[14px] h-[14px] shrink-0"
                    />
                    <span>{entry.masked ? '***' : formatCompact(entry.playCoins)}</span>
                  </div>

                  {/* Bonus */}
                  <div className="flex items-center justify-center gap-1 text-[12px] font-bold tabular-nums">
                    <img
                      src="/assets/game/coin.png?v=hd2"
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-[14px] h-[14px] shrink-0"
                    />
                    <span>{entry.masked ? '***' : formatCompact(entry.bonus)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Bottom Current Player Summary Card matching Screenshot 2 */}
          <div
            className="mt-1.5 rounded-[10px] px-2.5 py-2.5 grid grid-cols-[50px_1fr_74px_72px] items-center shrink-0"
            style={{
              background: 'linear-gradient(180deg, #1b4f36 0%, #103b25 100%)',
              border: '1px solid #3c7d57',
              boxShadow: '0 -3px 10px rgba(0,0,0,0.4)',
            }}
          >
            <div className="text-[20px] font-extrabold text-white text-center tabular-nums">
              {userRankLabel}
            </div>
            <div className="flex items-center gap-2 min-w-0 pl-1">
              <img
                src="/assets/game/avatar_camren.png"
                alt="Camren"
                referrerPolicy="no-referrer"
                className="w-[34px] h-[34px] rounded-full object-cover shrink-0 border border-white/60"
              />
              <span className="text-[13px] font-bold text-white truncate">
                Camren
              </span>
            </div>
            <div className="flex items-center justify-center gap-1 text-[12.5px] font-bold text-[#f3f5ec] tabular-nums">
              <img
                src="/assets/game/coin.png"
                alt=""
                referrerPolicy="no-referrer"
                className="w-[14px] h-[14px] shrink-0"
              />
              <span>{userPlayCoins > 0 ? formatCompact(userPlayCoins) : '0'}</span>
            </div>
            <div className="flex items-center justify-center gap-1 text-[12.5px] font-bold text-[#f3f5ec] tabular-nums">
              <img
                src="/assets/game/coin.png"
                alt=""
                referrerPolicy="no-referrer"
                className="w-[14px] h-[14px] shrink-0"
              />
              <span>
                {userBonusEstimate > 0 ? formatComma(userBonusEstimate) : '0'}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Date Tabs matching Screenshot 2 */}
        <div className="grid grid-cols-2 gap-3 px-1 shrink-0">
          <button
            type="button"
            onClick={() => setSelectedDay('today')}
            className="py-2 rounded-[7px] text-[13px] font-bold tracking-wide cursor-pointer transition-all active:scale-95 tabular-nums"
            style={
              selectedDay === 'today'
                ? {
                    background: 'linear-gradient(180deg, #982b0c 0%, #6f1904 100%)',
                    color: '#fff6e4',
                    boxShadow: 'inset 0 1px 1px rgba(255,190,150,0.4), 0 2px 5px rgba(0,0,0,0.4)',
                  }
                : {
                    background: 'linear-gradient(180deg, #62170c 0%, #480e06 100%)',
                    color: '#d8b6a2',
                  }
            }
          >
            2026-11-27
          </button>
          <button
            type="button"
            onClick={() => setSelectedDay('yesterday')}
            className="py-2 rounded-[7px] text-[13px] font-bold tracking-wide cursor-pointer transition-all active:scale-95 tabular-nums"
            style={
              selectedDay === 'yesterday'
                ? {
                    background: 'linear-gradient(180deg, #982b0c 0%, #6f1904 100%)',
                    color: '#fff6e4',
                    boxShadow: 'inset 0 1px 1px rgba(255,190,150,0.4), 0 2px 5px rgba(0,0,0,0.4)',
                  }
                : {
                    background: 'linear-gradient(180deg, #62170c 0%, #480e06 100%)',
                    color: '#d8b6a2',
                  }
            }
          >
            2026-11-26
          </button>
        </div>
      </div>
    </div>
  );
};
