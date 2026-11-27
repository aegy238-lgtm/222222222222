import React from 'react';
import { ITEM_BY_ID, ItemId, TREASURE_CHESTS, TreasureChest } from '../types/game';
import { formatComma } from '../utils/format';

interface BottomPanelsProps {
  balance: number;
  todayWinning: number;
  recentResults: ItemId[];
  prizePool: number;
  claimedChestIds: string[];
  onOpenTopUp: () => void;
  onOpenChest: (chest: TreasureChest) => void;
  onOpenSeasonInfo: () => void;
}

export const BottomPanels: React.FC<BottomPanelsProps> = ({
  balance,
  todayWinning,
  recentResults,
  prizePool,
  claimedChestIds,
  onOpenTopUp,
  onOpenChest,
  onOpenSeasonInfo,
}) => {
  return (
    <div className="panel-wood-outer flex-1 px-2.5 pt-2 pb-2.5 flex flex-col gap-2">
      {/* Row 1: Balance & Today's Winning */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onOpenTopUp}
          title="Click to claim free coins"
          className="panel-wood rounded-[9px] px-3 py-2 flex items-center justify-between gap-1.5 text-left cursor-pointer transition-transform active:scale-[0.98] hover:brightness-110"
        >
          <span className="text-[12.5px] font-medium text-[#f2d6b3] whitespace-nowrap">
            Balance
          </span>
          <div className="flex items-center gap-1 min-w-0">
            <img
              src="/assets/game/coin.png?v=hd2"
              alt="Coins"
              referrerPolicy="no-referrer"
              className="w-[17px] h-[17px] shrink-0 object-contain"
            />
            <span className="text-[14px] font-bold text-[#f9e8cd] tabular-nums truncate">
              {formatComma(balance)}
            </span>
          </div>
        </button>

        <div className="panel-wood rounded-[9px] px-3 py-1.5 flex items-center justify-between gap-1.5">
          <div className="text-[12px] font-medium text-[#f2d6b3] leading-[1.15]">
            <div>Today&apos;s</div>
            <div>Winning</div>
          </div>
          <div className="flex items-center gap-1 min-w-0">
            <img
              src="/assets/game/coin.png?v=hd2"
              alt="Winnings"
              referrerPolicy="no-referrer"
              className="w-[17px] h-[17px] shrink-0 object-contain"
            />
            <span className="text-[14px] font-bold text-[#f9e8cd] tabular-nums truncate">
              {formatComma(todayWinning)}
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Result History Strip (Last 7 winners + yellow "New" tag on leftmost) */}
      <div className="panel-wood rounded-[9px] px-3 py-2 flex items-center justify-between gap-2">
        <span className="text-[13.5px] font-bold text-[#f7e7cf] shrink-0">
          Result:
        </span>
        <div className="flex-1 grid grid-cols-7 items-center gap-1">
          {recentResults.slice(0, 7).map((itemId, idx) => {
            const item = ITEM_BY_ID[itemId];
            return (
              <div
                key={`${itemId}-${idx}`}
                className="relative flex flex-col items-center justify-center h-[34px]"
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-[30px] h-[30px] object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]"
                />
                {idx === 0 && (
                  <span
                    className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 px-1.5 py-[0.5px] rounded-full text-[8.5px] font-black text-[#4d1e04] leading-none shadow-sm whitespace-nowrap"
                    style={{
                      background: 'linear-gradient(180deg, #ffe95c 0%, #f5b91a 100%)',
                      border: '0.5px solid #fff7b2',
                    }}
                  >
                    New
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 3: S-Shield Badge + 5 Treasure Chests Milestone Strip */}
      <div className="panel-wood rounded-[9px] px-2 py-2 grid grid-cols-6 items-center gap-1">
        {/* Leftmost Golden S Diamond Shield */}
        <button
          type="button"
          onClick={onOpenSeasonInfo}
          title="Season Treasure Vault"
          className="flex flex-col items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <img
            src="/assets/game/badge_s.png?v=hd2"
            alt="Season Vault"
            referrerPolicy="no-referrer"
            className="w-[38px] h-[38px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
          />
        </button>

        {/* 5 Milestone Treasure Chests */}
        {TREASURE_CHESTS.map((chest) => {
          const isUnlocked = prizePool >= chest.target;
          const isClaimed = claimedChestIds.includes(chest.id);
          const canClaim = isUnlocked && !isClaimed;

          return (
            <button
              key={chest.id}
              type="button"
              onClick={() => onOpenChest(chest)}
              title={`${chest.tierName} (${chest.label})`}
              className="relative flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-transform hover:scale-105 active:scale-95"
            >
              {canClaim && (
                <span
                  className="pointer-events-none absolute -top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#ffe64d] animate-ping"
                />
              )}
              <img
                src={chest.icon}
                alt={chest.tierName}
                referrerPolicy="no-referrer"
                className={`w-[42px] h-[36px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] ${
                  isClaimed ? 'opacity-65' : ''
                }`}
              />
              <span className="text-[11px] font-bold text-[#f7e5c6] leading-none tabular-nums">
                {chest.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
