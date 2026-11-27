import React from 'react';
import { Volume2, VolumeX, RotateCcw, Coins } from 'lucide-react';
import {
  ITEM_BY_ID,
  RoundRecord,
  TREASURE_CHESTS,
  TreasureChest,
} from '../types/game';
import { formatComma, formatCompact } from '../utils/format';

interface RecordsModalProps {
  isOpen: boolean;
  records: RoundRecord[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onClearCurrentBets: () => void;
  hasCurrentBets: boolean;
  onClaimFreeCoins: (amount: number) => void;
  onClose: () => void;
}

export const RecordsModal: React.FC<RecordsModalProps> = ({
  isOpen,
  records,
  soundEnabled,
  onToggleSound,
  onClearCurrentBets,
  hasCurrentBets,
  onClaimFreeCoins,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-faceted-emerald w-full max-h-[82%] rounded-[18px] p-4 border-2 border-[#f2cf79]/70 shadow-2xl flex flex-col gap-3 overflow-hidden"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-[18px] font-bold text-[#fff4c7]">
            Play Records &amp; Controls
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-md bg-[#1d4f2b] border border-[#6ca378] text-white flex items-center justify-center cursor-pointer font-bold"
          >
            ✕
          </button>
        </div>

        {/* Quick Action Row */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            className="py-2 px-3 rounded-lg bg-[#093e1c] border border-[#3a8751] text-[#eaf7e9] text-[12.5px] font-semibold flex items-center justify-center gap-2 cursor-pointer hover:brightness-110"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#ffe266]" /> : <VolumeX className="w-4 h-4 text-rose-300" />}
            <span>{soundEnabled ? 'Sound: On' : 'Sound: Off'}</span>
          </button>

          <button
            type="button"
            disabled={!hasCurrentBets}
            onClick={() => {
              onClearCurrentBets();
              onClose();
            }}
            className="py-2 px-3 rounded-lg bg-[#093e1c] border border-[#3a8751] text-[#eaf7e9] text-[12.5px] font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110"
          >
            <RotateCcw className="w-4 h-4 text-[#ffe266]" />
            <span>Refund Bets</span>
          </button>
        </div>

        {/* Instant Free Coins Bar */}
        <div className="rounded-lg bg-[#063616]/90 border border-[#d6aa4f]/40 p-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[12.5px] text-[#f5ebd2]">
            <Coins className="w-4 h-4 text-[#ffd84d] shrink-0" />
            <span>Need more coins to play?</span>
          </div>
          <button
            type="button"
            onClick={() => onClaimFreeCoins(500_000)}
            className="px-3 py-1.5 rounded-md text-[12px] font-extrabold text-[#3c1903] cursor-pointer active:scale-95 whitespace-nowrap"
            style={{
              background: 'linear-gradient(180deg, #ffeb7a 0%, #f0a71b 100%)',
            }}
          >
            +500K Free
          </button>
        </div>

        {/* Recent Round History List */}
        <div className="flex-1 overflow-y-auto custom-scroll flex flex-col gap-1.5 min-h-[140px]">
          {records.length === 0 ? (
            <div className="text-center text-[13px] text-[#b8dcb8] py-8">
              Place a bet on Fruits or Meat to see your round history here.
            </div>
          ) : (
            records.map((rec) => {
              const winItem =
                rec.winningItemId !== 'ALL_FRUITS' && rec.winningItemId !== 'ALL_MEAT'
                  ? ITEM_BY_ID[rec.winningItemId]
                  : null;
              return (
                <div
                  key={`${rec.roundNumber}-${rec.timestamp}`}
                  className="rounded-lg bg-[#073a19]/85 border border-[#2d7944]/45 px-3 py-2 flex items-center justify-between gap-2 text-[12px]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {winItem ? (
                      <img
                        src={winItem.icon}
                        alt={winItem.name}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 object-contain shrink-0"
                      />
                    ) : (
                      <span className="px-1.5 py-0.5 rounded bg-amber-400 text-[#3e1a03] font-black text-[10px]">
                        GRAND
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="font-bold text-white tabular-nums">
                        Round {rec.roundNumber}
                      </div>
                      <div className="text-[#aed9b0] text-[11px] tabular-nums">
                        Bet: {formatCompact(rec.totalBet)}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`font-extrabold tabular-nums ${
                      rec.totalWin > 0 ? 'text-[#ffe55c]' : 'text-[#9ac69d]'
                    }`}
                  >
                    {rec.totalWin > 0 ? `+${formatComma(rec.totalWin)}` : '0'}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

interface ChestModalProps {
  chest: TreasureChest | null;
  prizePool: number;
  claimedChestIds: string[];
  onClaimChest: (chest: TreasureChest) => void;
  onClose: () => void;
}

export const ChestModal: React.FC<ChestModalProps> = ({
  chest,
  prizePool,
  claimedChestIds,
  onClaimChest,
  onClose,
}) => {
  if (!chest) return null;

  const isUnlocked = prizePool >= chest.target;
  const isClaimed = claimedChestIds.includes(chest.id);
  const progressPct = Math.min(100, Math.round((prizePool / chest.target) * 100));

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/65 p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-faceted-emerald w-full rounded-[18px] p-5 border-2 border-[#f4d078] shadow-2xl text-center flex flex-col items-center gap-3"
      >
        <div className="text-[17px] font-extrabold text-[#fff1b5]">
          {chest.tierName}
        </div>
        <img
          src={chest.icon}
          alt={chest.tierName}
          referrerPolicy="no-referrer"
          className="w-[78px] h-[72px] object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]"
        />
        <div className="text-[13px] text-[#daf0da]">
          Unlocks when Prize Pool reaches{' '}
          <span className="font-bold text-[#ffe469]">{chest.label}</span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-[#062d13] rounded-full h-3 overflow-hidden border border-[#3e8f55]">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, #f5b91a 0%, #fff08a 100%)',
            }}
          />
        </div>
        <div className="text-[12px] font-semibold text-[#c5e5c7] tabular-nums">
          {formatCompact(prizePool)} / {chest.label} ({progressPct}%)
        </div>

        <div className="flex items-center gap-1.5 text-[14px] font-bold text-[#ffe873] tabular-nums">
          <span>Vault Reward:</span>
          <img src="/assets/game/coin.png?v=hd2" alt="" referrerPolicy="no-referrer" className="w-4 h-4" />
          <span>+{formatComma(chest.reward)}</span>
        </div>

        <div className="flex items-center gap-2.5 w-full mt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 rounded-lg bg-[#0d4d23] border border-[#44935a] text-white text-[13px] font-bold cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            disabled={!isUnlocked || isClaimed}
            onClick={() => {
              onClaimChest(chest);
              onClose();
            }}
            className="flex-1 py-2 rounded-lg text-[13px] font-extrabold text-[#3c1802] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(180deg, #ffeb7a 0%, #efa319 100%)',
            }}
          >
            {isClaimed ? 'Claimed' : isUnlocked ? 'Claim Reward' : 'Locked'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface TopUpModalProps {
  isOpen: boolean;
  balance: number;
  onClaim: (amount: number) => void;
  onClose: () => void;
}

export const TopUpModal: React.FC<TopUpModalProps> = ({
  isOpen,
  balance,
  onClaim,
  onClose,
}) => {
  if (!isOpen) return null;

  const packs = [
    { label: '+100K', amount: 100_000 },
    { label: '+1M', amount: 1_000_000 },
    { label: '+10M', amount: 10_000_000 },
  ];

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/65 p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-faceted-emerald w-full rounded-[18px] p-5 border-2 border-[#f4d078] shadow-2xl flex flex-col items-center gap-3 text-center"
      >
        <h3 className="text-[18px] font-extrabold text-[#fff2b8]">
          Free Coin Vault
        </h3>
        <div className="flex items-center gap-1.5 text-[14px] text-[#dff3df] tabular-nums">
          <span>Current Balance:</span>
          <img src="/assets/game/coin.png" alt="" referrerPolicy="no-referrer" className="w-4 h-4" />
          <span className="font-bold text-[#ffe666]">{formatComma(balance)}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 w-full mt-1">
          {packs.map((pack) => (
            <button
              key={pack.label}
              type="button"
              onClick={() => {
                onClaim(pack.amount);
                onClose();
              }}
              className="py-2.5 rounded-lg text-[14px] font-extrabold text-[#3d1902] cursor-pointer transition-transform active:scale-95"
              style={{
                background: 'linear-gradient(180deg, #ffed82 0%, #f0a418 100%)',
                boxShadow: '0 3px 6px rgba(0,0,0,0.4)',
              }}
            >
              {pack.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 mt-1 rounded-lg bg-[#0d4d23] border border-[#44935a] text-white text-[13px] font-bold cursor-pointer"
        >
          Back to Game
        </button>
      </div>
    </div>
  );
};

interface SeasonVaultModalProps {
  isOpen: boolean;
  prizePool: number;
  claimedChestIds: string[];
  onSelectChest: (chest: TreasureChest) => void;
  onClose: () => void;
}

export const SeasonVaultModal: React.FC<SeasonVaultModalProps> = ({
  isOpen,
  prizePool,
  claimedChestIds,
  onSelectChest,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-faceted-emerald w-full rounded-[18px] p-4 border-2 border-[#f4d078] shadow-2xl flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/assets/game/badge_s.png?v=hd2" alt="S" referrerPolicy="no-referrer" className="w-7 h-7 object-contain" />
            <h3 className="text-[17px] font-extrabold text-[#fff2b8]">
              Season Treasure Milestones
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-md bg-[#1d4f2b] border border-[#6ca378] text-white font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {TREASURE_CHESTS.map((chest) => {
            const unlocked = prizePool >= chest.target;
            const claimed = claimedChestIds.includes(chest.id);
            return (
              <button
                key={chest.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectChest(chest);
                }}
                className="rounded-lg bg-[#083c1a] border border-[#34814b]/55 px-3 py-2 flex items-center justify-between gap-2 text-left cursor-pointer hover:brightness-110"
              >
                <div className="flex items-center gap-2.5">
                  <img src={chest.icon} alt={chest.tierName} referrerPolicy="no-referrer" className="w-9 h-8 object-contain" />
                  <div>
                    <div className="text-[13px] font-bold text-white">{chest.tierName}</div>
                    <div className="text-[11px] text-[#b4ddb7] tabular-nums">
                      Target: {chest.label} · Reward: +{formatCompact(chest.reward)}
                    </div>
                  </div>
                </div>
                <span
                  className={`text-[11px] font-extrabold px-2 py-1 rounded ${
                    claimed
                      ? 'bg-[#1a542d] text-[#95cb9c]'
                      : unlocked
                        ? 'bg-[#ffd84d] text-[#3e1a03]'
                        : 'bg-[#0b2e16] text-[#89b58e]'
                  }`}
                >
                  {claimed ? 'Claimed' : unlocked ? 'Ready' : 'Locked'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
