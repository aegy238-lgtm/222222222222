import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BottomPanels } from './components/BottomPanels';
import { ChipTray } from './components/ChipTray';
import { GameBoard } from './components/GameBoard';
import { JackpotHeader } from './components/JackpotHeader';
import { LeaderboardView } from './components/LeaderboardView';
import { PrizeModal } from './components/PrizeModal';
import { RulesModal } from './components/RulesModal';
import { TopHeader } from './components/TreasureTitle';
import {
  ChestModal,
  RecordsModal,
  SeasonVaultModal,
  TopUpModal,
} from './components/UtilityModals';
import {
  ActiveScreen,
  CLOCKWISE_RING,
  GAME_ITEMS,
  GamePhase,
  INITIAL_RESULTS,
  ITEM_BY_ID,
  ItemId,
  PrizeOutcome,
  RoundRecord,
  SIMULATED_WINNERS,
  TODAY_LEADERBOARD,
  TreasureChest,
} from './types/game';
import { formatComma } from './utils/format';
import { soundFX } from './utils/sound';

const STORAGE_KEY = 'treasure_hunter_state_v1';

interface SavedState {
  balance: number;
  todayWinning: number;
  totalWageredToday: number;
  roundNumber: number;
  prizePool: number;
  recentResults: ItemId[];
  claimedChestIds: string[];
  records: RoundRecord[];
}

function loadInitialState(): SavedState {
  const defaults: SavedState = {
    balance: 391_500,
    todayWinning: 0,
    totalWageredToday: 0,
    roundNumber: 1528,
    prizePool: 261_667_669,
    recentResults: INITIAL_RESULTS,
    claimedChestIds: [],
    records: [],
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      balance: typeof parsed.balance === 'number' ? parsed.balance : defaults.balance,
      todayWinning:
        typeof parsed.todayWinning === 'number'
          ? parsed.todayWinning
          : defaults.todayWinning,
      totalWageredToday:
        typeof parsed.totalWageredToday === 'number'
          ? parsed.totalWageredToday
          : defaults.totalWageredToday,
      roundNumber:
        typeof parsed.roundNumber === 'number'
          ? parsed.roundNumber
          : defaults.roundNumber,
      prizePool:
        typeof parsed.prizePool === 'number'
          ? parsed.prizePool
          : defaults.prizePool,
      recentResults:
        Array.isArray(parsed.recentResults) && parsed.recentResults.length >= 7
          ? parsed.recentResults.slice(0, 7)
          : defaults.recentResults,
      claimedChestIds: Array.isArray(parsed.claimedChestIds)
        ? parsed.claimedChestIds
        : [],
      records: Array.isArray(parsed.records) ? parsed.records.slice(0, 30) : [],
    };
  } catch {
    return defaults;
  }
}

function pickWeightedOutcome(): {
  type: 'SINGLE' | 'ALL_FRUITS' | 'ALL_MEAT';
  winningItemId: ItemId;
} {
  // Small chance for Grand Prize (All Fruits or All Meat) matching Rules
  const grandRoll = Math.random();
  if (grandRoll < 0.025) {
    return { type: 'ALL_FRUITS', winningItemId: 'apple' };
  }
  if (grandRoll < 0.04) {
    return { type: 'ALL_MEAT', winningItemId: 'steak' };
  }

  const totalWeight = GAME_ITEMS.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const item of GAME_ITEMS) {
    roll -= item.weight;
    if (roll <= 0) {
      return { type: 'SINGLE', winningItemId: item.id };
    }
  }
  return { type: 'SINGLE', winningItemId: 'apple' };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('GAME');
  const [phase, setPhase] = useState<GamePhase>('SELECTING');
  const [timeLeft, setTimeLeft] = useState<number>(26);
  const [prizeCountdown, setPrizeCountdown] = useState<number>(4);

  const [roundNumber, setRoundNumber] = useState<number>(initial.roundNumber);
  const [prizePool, setPrizePool] = useState<number>(initial.prizePool);
  const [balance, setBalance] = useState<number>(initial.balance);
  const [todayWinning, setTodayWinning] = useState<number>(initial.todayWinning);
  const [totalWageredToday, setTotalWageredToday] = useState<number>(
    initial.totalWageredToday
  );
  const [recentResults, setRecentResults] = useState<ItemId[]>(
    initial.recentResults
  );
  const [claimedChestIds, setClaimedChestIds] = useState<string[]>(
    initial.claimedChestIds
  );
  const [records, setRecords] = useState<RoundRecord[]>(initial.records);

  const [selectedChipValue, setSelectedChipValue] = useState<number>(1_000);
  const [bets, setBets] = useState<Partial<Record<ItemId, number>>>({});
  const [lastBetItemId, setLastBetItemId] = useState<ItemId | null>(null);
  const [activeSpinItemId, setActiveSpinItemId] = useState<ItemId | null>(null);
  const [highlightedGrandCategory, setHighlightedGrandCategory] = useState<
    'fruit' | 'meat' | null
  >(null);
  const [prizeOutcome, setPrizeOutcome] = useState<PrizeOutcome | null>(null);

  // Modals & notifications
  const [isRulesOpen, setIsRulesOpen] = useState<boolean>(false);
  const [isRecordsOpen, setIsRecordsOpen] = useState<boolean>(false);
  const [isTopUpOpen, setIsTopUpOpen] = useState<boolean>(false);
  const [isSeasonOpen, setIsSeasonOpen] = useState<boolean>(false);
  const [activeChest, setActiveChest] = useState<TreasureChest | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Refs to read latest bets/state cleanly inside spin timeouts
  const betsRef = useRef(bets);
  betsRef.current = bets;
  const roundRef = useRef(roundNumber);
  roundRef.current = roundNumber;
  const prizePoolRef = useRef(prizePool);
  prizePoolRef.current = prizePool;
  const spinTimeoutsRef = useRef<number[]>([]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2200);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  // Persist core progress to localStorage
  useEffect(() => {
    try {
      const payload: SavedState = {
        balance,
        todayWinning,
        totalWageredToday,
        roundNumber,
        prizePool,
        recentResults,
        claimedChestIds,
        records: records.slice(0, 30),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota issues
    }
  }, [
    balance,
    todayWinning,
    totalWageredToday,
    roundNumber,
    prizePool,
    recentResults,
    claimedChestIds,
    records,
  ]);

  const clearSpinTimers = useCallback(() => {
    spinTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
    spinTimeoutsRef.current = [];
  }, []);

  useEffect(() => clearSpinTimers, [clearSpinTimers]);

  const finishSpinAndReveal = useCallback(
    (result: { type: 'SINGLE' | 'ALL_FRUITS' | 'ALL_MEAT'; winningItemId: ItemId }) => {
      const currentBets = betsRef.current;
      const currentRound = roundRef.current;
      const userPlayAmount = Object.values(currentBets).reduce(
        (sum, val) => sum + (val ?? 0),
        0
      );

      let userWinnings = 0;
      const winItem = ITEM_BY_ID[result.winningItemId];

      if (result.type === 'ALL_FRUITS') {
        setHighlightedGrandCategory('fruit');
        GAME_ITEMS.filter((i) => i.category === 'fruit').forEach((item) => {
          const betOnItem = currentBets[item.id] ?? 0;
          if (betOnItem > 0) {
            userWinnings += betOnItem * item.multiplier + Math.floor(betOnItem * 5);
          }
        });
      } else if (result.type === 'ALL_MEAT') {
        setHighlightedGrandCategory('meat');
        GAME_ITEMS.filter((i) => i.category === 'meat').forEach((item) => {
          const betOnItem = currentBets[item.id] ?? 0;
          if (betOnItem > 0) {
            userWinnings += betOnItem * item.multiplier + Math.floor(betOnItem * 8);
          }
        });
      } else {
        const betOnWinner = currentBets[result.winningItemId] ?? 0;
        userWinnings = betOnWinner * winItem.multiplier;
      }

      if (userWinnings > 0) {
        setBalance((prev) => prev + userWinnings);
        setTodayWinning((prev) => prev + userWinnings);
        soundFX.playWinFanfare(result.type !== 'SINGLE');
      } else {
        soundFX.playRoundReveal();
      }

      // Prepend winning icon to the 7-slot Result history strip
      setRecentResults((prev) => [result.winningItemId, ...prev].slice(0, 7));

      // Save play record if user placed a bet
      if (userPlayAmount > 0) {
        setRecords((prev) =>
          [
            {
              roundNumber: currentRound,
              winningItemId:
                result.type === 'SINGLE' ? result.winningItemId : result.type,
              bets: { ...currentBets },
              totalBet: userPlayAmount,
              totalWin: userWinnings,
              timestamp: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            },
            ...prev,
          ].slice(0, 30)
        );
      }

      // Determine top winner banner for Prize Modal
      const sim =
        SIMULATED_WINNERS[currentRound % SIMULATED_WINNERS.length];
      const showPlayerAsWinner = userWinnings >= 500_000;

      setPrizeOutcome({
        roundNumber: currentRound,
        type: result.type,
        winningItemId: result.winningItemId,
        multiplier: winItem.multiplier,
        userPlayAmount,
        userWinnings,
        topWinnerName: showPlayerAsWinner ? 'Camren' : sim.name,
        topWinnerAvatar: showPlayerAsWinner
          ? '/assets/game/avatar_camren.png'
          : sim.avatar,
        topWinnerAmount: showPlayerAsWinner ? userWinnings : sim.baseWin,
      });

      setPrizeCountdown(4);
      setPhase('PRIZE');
    },
    []
  );

  const startSpinSequence = useCallback(() => {
    clearSpinTimers();
    setPhase('SPINNING');
    setHighlightedGrandCategory(null);

    const outcome = pickWeightedOutcome();
    const targetRingIdx = CLOCKWISE_RING.indexOf(outcome.winningItemId);
    // 3 full clockwise laps + land exactly on targetRingIdx
    const totalSteps = 24 + targetRingIdx;

    let elapsed = 0;
    for (let step = 0; step <= totalSteps; step++) {
      // Smooth accelerate -> fast cruise -> dramatic ease-out deceleration
      let delay = 85;
      if (step < 4) {
        delay = 140 - step * 18;
      } else if (step > totalSteps - 8) {
        const rem = step - (totalSteps - 8);
        delay = 85 + rem * rem * 8;
      }
      elapsed += delay;

      const tId = window.setTimeout(() => {
        const currentItem = CLOCKWISE_RING[step % CLOCKWISE_RING.length];
        setActiveSpinItemId(currentItem);
        soundFX.playSpinTick(step);

        if (step === totalSteps) {
          const revealId = window.setTimeout(() => {
            finishSpinAndReveal(outcome);
          }, 420);
          spinTimeoutsRef.current.push(revealId);
        }
      }, elapsed);

      spinTimeoutsRef.current.push(tId);
    }
  }, [clearSpinTimers, finishSpinAndReveal]);

  const advanceToNextRound = useCallback(() => {
    setPrizeOutcome(null);
    setActiveSpinItemId(null);
    setHighlightedGrandCategory(null);
    setBets({});
    setRoundNumber((r) => r + 1);
    setTimeLeft(30);
    setPhase('SELECTING');
  }, []);

  // Main 1-second timer for SELECTING and PRIZE phases + gentle live jackpot growth
  useEffect(() => {
    if (phase === 'SELECTING') {
      const interval = window.setInterval(() => {
        // Subtle simulated room bets growing the prize pool odometer
        setPrizePool((pool) => pool + Math.floor(Math.random() * 1_650) + 120);

        setTimeLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(interval);
            startSpinSequence();
            return 0;
          }
          if (prev <= 4) {
            soundFX.playCountdownUrgent();
          }
          return prev - 1;
        });
      }, 1000);
      return () => window.clearInterval(interval);
    }

    if (phase === 'PRIZE') {
      const interval = window.setInterval(() => {
        setPrizeCountdown((prev) => {
          if (prev <= 1) {
            window.clearInterval(interval);
            advanceToNextRound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => window.clearInterval(interval);
    }
  }, [phase, startSpinSequence, advanceToNextRound]);

  const handleSelectChip = useCallback((value: number) => {
    setSelectedChipValue(value);
    soundFX.playChipSelect();
  }, []);

  const handlePlaceBet = useCallback(
    (itemId: ItemId) => {
      if (phase !== 'SELECTING') return;
      if (balance < selectedChipValue) {
        showToast('Not enough balance! Tap Balance to claim free coins.');
        setIsTopUpOpen(true);
        return;
      }

      soundFX.playBetPlace();
      setBalance((prev) => prev - selectedChipValue);
      setTotalWageredToday((prev) => prev + selectedChipValue);
      setPrizePool((prev) => prev + Math.floor(selectedChipValue * 0.25));
      setBets((prev) => ({
        ...prev,
        [itemId]: (prev[itemId] ?? 0) + selectedChipValue,
      }));
      setLastBetItemId(itemId);
      window.setTimeout(() => setLastBetItemId(null), 130);
    },
    [phase, balance, selectedChipValue, showToast]
  );

  const handleClearCurrentBets = useCallback(() => {
    if (phase !== 'SELECTING') return;
    const refund = Object.values(bets).reduce((sum, v) => sum + (v ?? 0), 0);
    if (refund <= 0) return;
    setBalance((prev) => prev + refund);
    setTotalWageredToday((prev) => Math.max(0, prev - refund));
    setBets({});
    showToast(`Refunded ${formatComma(refund)} coins`);
  }, [phase, bets, showToast]);

  const handleClaimFreeCoins = useCallback(
    (amount: number) => {
      soundFX.playWinFanfare(false);
      setBalance((prev) => prev + amount);
      showToast(`+${formatComma(amount)} coins added to Balance!`);
    },
    [showToast]
  );

  const handleClaimChest = useCallback(
    (chest: TreasureChest) => {
      if (claimedChestIds.includes(chest.id) || prizePool < chest.target) return;
      soundFX.playWinFanfare(true);
      setClaimedChestIds((prev) => [...prev, chest.id]);
      setBalance((prev) => prev + chest.reward);
      setTodayWinning((prev) => prev + chest.reward);
      showToast(`Claimed ${chest.tierName}: +${formatComma(chest.reward)}!`);
    },
    [claimedChestIds, prizePool, showToast]
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundFX.enabled = next;
      return next;
    });
  }, []);

  // Compute user's live rank label based on total wagered today vs Top 20
  const userRankLabel = useMemo(() => {
    if (totalWageredToday <= 0) return '99+';
    const beaten = TODAY_LEADERBOARD.findIndex(
      (entry) => totalWageredToday >= entry.playCoins
    );
    if (beaten !== -1) return String(beaten + 1);
    if (totalWageredToday >= 5_000_000) return '42';
    if (totalWageredToday >= 1_000_000) return '68';
    return '99+';
  }, [totalWageredToday]);

  const userBonusEstimate = useMemo(() => {
    if (userRankLabel === '99+') return 0;
    const rankNum = Number(userRankLabel);
    if (rankNum === 1) return Math.floor(prizePool * 0.4);
    if (rankNum === 2) return Math.floor(prizePool * 0.2);
    if (rankNum === 3) return Math.floor(prizePool * 0.1);
    if (rankNum <= 5) return Math.floor(prizePool * 0.05);
    if (rankNum <= 10) return Math.floor(prizePool * 0.02);
    if (rankNum <= 20) return Math.floor(prizePool * 0.01);
    return 0;
  }, [userRankLabel, prizePool]);

  const hasCurrentBets = Object.values(bets).some((v) => (v ?? 0) > 0);

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center sm:py-3 sm:px-4"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, #0c3d1e 0%, #051e0f 55%, #020d06 100%)',
      }}
    >
      {/* Mobile-Proportioned Exact Arcade Cabinet (729:1280 ratio) */}
      <main
        className="relative w-full max-w-[432px] min-h-[100dvh] sm:min-h-0 sm:h-[min(95dvh,780px)] sm:rounded-[24px] overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:border-2 sm:border-[#d4a548]/40"
        style={{
          background:
            'linear-gradient(180deg, #062b14 0%, #093b1b 16%, #053316 42%, #8e471c 75%, #7c3c16 100%)',
        }}
      >
        {/* Top Arched Golden Title, Round #, and Action Icons */}
        <TopHeader
          roundNumber={roundNumber}
          activeScreen={activeScreen}
          onOpenRecords={() => setIsRecordsOpen(true)}
          onOpenRules={() => setIsRulesOpen(true)}
          onCloseOrBack={() => {
            if (activeScreen === 'LEADERBOARD') {
              setActiveScreen('GAME');
            } else {
              setIsRecordsOpen(true);
            }
          }}
        />

        {/* Shared Jackpot Odometer & Podium Bar */}
        <JackpotHeader
          prizePool={prizePool}
          userRankLabel={userRankLabel}
          isLeaderboardOpen={activeScreen === 'LEADERBOARD'}
          onToggleLeaderboard={() =>
            setActiveScreen((s) => (s === 'GAME' ? 'LEADERBOARD' : 'GAME'))
          }
        />

        {/* Main Screen Switch: Game Board vs Leaderboard (Screenshot 1 vs Screenshot 2) */}
        {activeScreen === 'GAME' ? (
          <div className="flex-1 flex flex-col min-h-0">
            <GameBoard
              phase={phase}
              timeLeft={timeLeft}
              bets={bets}
              activeSpinItemId={activeSpinItemId}
              highlightedGrandCategory={highlightedGrandCategory}
              lastBetItemId={lastBetItemId}
              onPlaceBet={handlePlaceBet}
              onSpinNow={startSpinSequence}
            />

            <ChipTray
              selectedChipValue={selectedChipValue}
              onSelectChip={handleSelectChip}
            />

            <BottomPanels
              balance={balance}
              todayWinning={todayWinning}
              recentResults={recentResults}
              prizePool={prizePool}
              claimedChestIds={claimedChestIds}
              onOpenTopUp={() => setIsTopUpOpen(true)}
              onOpenChest={(chest) => setActiveChest(chest)}
              onOpenSeasonInfo={() => setIsSeasonOpen(true)}
            />
          </div>
        ) : (
          <LeaderboardView
            userPlayCoins={totalWageredToday}
            userBonusEstimate={userBonusEstimate}
            userRankLabel={userRankLabel}
          />
        )}

        {/* Toast Notification */}
        {toastMsg && (
          <div className="pointer-events-none absolute top-[148px] left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-full bg-[#052912]/95 border border-[#f5d071] text-[#fff4c4] text-[12px] font-bold shadow-lg whitespace-nowrap">
            {toastMsg}
          </div>
        )}

        {/* Screenshot 4: Automatic Prize Result Sheet */}
        {activeScreen === 'GAME' && phase === 'PRIZE' && (
          <PrizeModal
            outcome={prizeOutcome}
            secondsRemaining={prizeCountdown}
            onDismiss={advanceToNextRound}
          />
        )}

        {/* Screenshot 3: Rules Overlay */}
        <RulesModal
          isOpen={isRulesOpen}
          onClose={() => setIsRulesOpen(false)}
        />

        {/* Utility Modals (Play Records, Chest Milestones, Season Vault, Coin Top-Up) */}
        <RecordsModal
          isOpen={isRecordsOpen}
          records={records}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onClearCurrentBets={handleClearCurrentBets}
          hasCurrentBets={hasCurrentBets}
          onClaimFreeCoins={handleClaimFreeCoins}
          onClose={() => setIsRecordsOpen(false)}
        />

        <ChestModal
          chest={activeChest}
          prizePool={prizePool}
          claimedChestIds={claimedChestIds}
          onClaimChest={handleClaimChest}
          onClose={() => setActiveChest(null)}
        />

        <SeasonVaultModal
          isOpen={isSeasonOpen}
          prizePool={prizePool}
          claimedChestIds={claimedChestIds}
          onSelectChest={(c) => setActiveChest(c)}
          onClose={() => setIsSeasonOpen(false)}
        />

        <TopUpModal
          isOpen={isTopUpOpen}
          balance={balance}
          onClaim={handleClaimFreeCoins}
          onClose={() => setIsTopUpOpen(false)}
        />
      </main>
    </div>
  );
}
