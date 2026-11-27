export type ItemId =
  | 'skewer'
  | 'orange'
  | 'drumstick'
  | 'cherry'
  | 'lemon'
  | 'steak'
  | 'apple'
  | 'fish';

export type ItemCategory = 'fruit' | 'meat';

export interface GameItem {
  id: ItemId;
  name: string;
  multiplier: number;
  category: ItemCategory;
  icon: string;
  gridIndex: number; // 0..8 where 4 is center timer
  ringIndex: number; // 0..7 clockwise marquee order
  weight: number;    // RNG selection weight
}

export interface ChipTier {
  id: string;
  label: string;
  value: number;
  icon: string;
}

export interface TreasureChest {
  id: string;
  label: string;
  target: number;
  reward: number;
  icon: string;
  tierName: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  playCoins: number;
  bonus: number;
  masked?: boolean;
}

export interface RoundRecord {
  roundNumber: number;
  winningItemId: ItemId | 'ALL_FRUITS' | 'ALL_MEAT';
  bets: Partial<Record<ItemId, number>>;
  totalBet: number;
  totalWin: number;
  timestamp: string;
}

export type GamePhase = 'SELECTING' | 'SPINNING' | 'PRIZE';

export type ActiveScreen = 'GAME' | 'LEADERBOARD';

export interface PrizeOutcome {
  roundNumber: number;
  type: 'SINGLE' | 'ALL_FRUITS' | 'ALL_MEAT';
  winningItemId: ItemId;
  multiplier: number;
  userPlayAmount: number;
  userWinnings: number;
  topWinnerName: string;
  topWinnerAvatar: string;
  topWinnerAmount: number;
}

export const GAME_ITEMS: GameItem[] = [
  {
    id: 'skewer',
    name: 'BBQ Skewer',
    multiplier: 15,
    category: 'meat',
    icon: '/assets/game/skewer.png?v=hd2',
    gridIndex: 0,
    ringIndex: 0,
    weight: 6,
  },
  {
    id: 'orange',
    name: 'Orange',
    multiplier: 5,
    category: 'fruit',
    icon: '/assets/game/orange.png?v=hd2',
    gridIndex: 1,
    ringIndex: 1,
    weight: 19,
  },
  {
    id: 'drumstick',
    name: 'Drumstick',
    multiplier: 25,
    category: 'meat',
    icon: '/assets/game/drumstick.png?v=hd2',
    gridIndex: 2,
    ringIndex: 2,
    weight: 4,
  },
  {
    id: 'cherry',
    name: 'Cherry',
    multiplier: 5,
    category: 'fruit',
    icon: '/assets/game/cherry.png?v=hd2',
    gridIndex: 3,
    ringIndex: 7,
    weight: 19,
  },
  {
    id: 'lemon',
    name: 'Lemon',
    multiplier: 5,
    category: 'fruit',
    icon: '/assets/game/lemon.png?v=hd2',
    gridIndex: 5,
    ringIndex: 3,
    weight: 19,
  },
  {
    id: 'steak',
    name: 'Roast Steak',
    multiplier: 45,
    category: 'meat',
    icon: '/assets/game/steak.png?v=hd2',
    gridIndex: 6,
    ringIndex: 6,
    weight: 2,
  },
  {
    id: 'apple',
    name: 'Red Apple',
    multiplier: 5,
    category: 'fruit',
    icon: '/assets/game/apple.png?v=hd2',
    gridIndex: 7,
    ringIndex: 5,
    weight: 19,
  },
  {
    id: 'fish',
    name: 'Grilled Fish',
    multiplier: 10,
    category: 'meat',
    icon: '/assets/game/fish.png?v=hd2',
    gridIndex: 8,
    ringIndex: 4,
    weight: 12,
  },
];

// Clockwise order around the 3x3 board for spinning marquee animation
export const CLOCKWISE_RING: ItemId[] = [
  'skewer',
  'orange',
  'drumstick',
  'lemon',
  'fish',
  'apple',
  'steak',
  'cherry',
];

export const ITEM_BY_ID: Record<ItemId, GameItem> = GAME_ITEMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ItemId, GameItem>
);

export const CHIP_TIERS: ChipTier[] = [
  { id: '1k', label: '1K', value: 1_000, icon: '/assets/game/chip_1k.png?v=hd2' },
  { id: '10k', label: '10K', value: 10_000, icon: '/assets/game/chip_10k.png?v=hd2' },
  { id: '100k', label: '100K', value: 100_000, icon: '/assets/game/chip_100k.png?v=hd2' },
  { id: '1m', label: '1M', value: 1_000_000, icon: '/assets/game/chip_1m.png?v=hd2' },
  { id: '5m', label: '5M', value: 5_000_000, icon: '/assets/game/chip_5m.png?v=hd2' },
  { id: '10m', label: '10M', value: 10_000_000, icon: '/assets/game/chip_10m.png?v=hd2' },
];

export const TREASURE_CHESTS: TreasureChest[] = [
  {
    id: '80m',
    label: '80M',
    target: 80_000_000,
    reward: 250_000,
    icon: '/assets/game/chest_80m.png?v=hd2',
    tierName: 'Ruby Vault Chest',
  },
  {
    id: '400m',
    label: '400M',
    target: 400_000_000,
    reward: 1_000_000,
    icon: '/assets/game/chest_400m.png?v=hd2',
    tierName: 'Sapphire Diamond Chest',
  },
  {
    id: '2b',
    label: '2B',
    target: 2_000_000_000,
    reward: 5_000_000,
    icon: '/assets/game/chest_2b.png?v=hd2',
    tierName: 'Amethyst Star Chest',
  },
  {
    id: '8b',
    label: '8B',
    target: 8_000_000_000,
    reward: 15_000_000,
    icon: '/assets/game/chest_8b.png?v=hd2',
    tierName: 'Royal Crown Chest',
  },
  {
    id: '30b',
    label: '30B',
    target: 30_000_000_000,
    reward: 50_000_000,
    icon: '/assets/game/chest_30b.png?v=hd2',
    tierName: 'Mythic Rainbow Chest',
  },
];

// Exact initial 7 results shown in Screenshot 1
export const INITIAL_RESULTS: ItemId[] = [
  'apple',
  'skewer',
  'cherry',
  'skewer',
  'apple',
  'apple',
  'apple',
];

export const TODAY_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: '♡MR♡ 7BI...', avatar: '/assets/game/avatar_1.png', playCoins: 428_500_000, bonus: 104_667_067, masked: true },
  { rank: 2, name: 'abid', avatar: '/assets/game/avatar_2.png', playCoins: 312_900_000, bonus: 52_333_533, masked: true },
  { rank: 3, name: '...رانQسگ', avatar: '/assets/game/avatar_3.png', playCoins: 245_100_000, bonus: 26_166_766, masked: true },
  { rank: 4, name: '✾---❥Off line,♡', avatar: '/assets/game/avatar_offline.png', playCoins: 184_000_000, bonus: 13_083_383, masked: true },
  { rank: 5, name: 'King_Hunter99', avatar: '/assets/game/avatar_1.png', playCoins: 141_250_000, bonus: 13_083_383, masked: true },
  { rank: 6, name: 'Sami_Gold', avatar: '/assets/game/avatar_2.png', playCoins: 98_400_000, bonus: 5_233_353, masked: true },
  { rank: 7, name: 'LuckyStar★', avatar: '/assets/game/avatar_3.png', playCoins: 76_200_000, bonus: 5_233_353, masked: true },
  { rank: 8, name: 'Noor_VIP', avatar: '/assets/game/avatar_offline.png', playCoins: 64_900_000, bonus: 5_233_353, masked: true },
  { rank: 9, name: 'Ayman_Pro', avatar: '/assets/game/avatar_2.png', playCoins: 51_300_000, bonus: 5_233_353, masked: true },
  { rank: 10, name: 'Royal_Ace', avatar: '/assets/game/avatar_1.png', playCoins: 44_700_000, bonus: 5_233_353, masked: true },
  { rank: 11, name: 'Zain_777', avatar: '/assets/game/avatar_3.png', playCoins: 31_800_000, bonus: 2_616_676, masked: true },
  { rank: 12, name: 'Mina_Crown', avatar: '/assets/game/avatar_offline.png', playCoins: 26_400_000, bonus: 2_616_676, masked: true },
];

export const YESTERDAY_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: '✾---❥Off line,♡', avatar: '/assets/game/avatar_offline.png', playCoins: 512_000_000, bonus: 118_400_000, masked: false },
  { rank: 2, name: '♡MR♡ 7BI...', avatar: '/assets/game/avatar_1.png', playCoins: 389_500_000, bonus: 59_200_000, masked: false },
  { rank: 3, name: 'abid', avatar: '/assets/game/avatar_2.png', playCoins: 274_200_000, bonus: 29_600_000, masked: false },
  { rank: 4, name: '...رانQسگ', avatar: '/assets/game/avatar_3.png', playCoins: 196_800_000, bonus: 14_800_000, masked: false },
  { rank: 5, name: 'GoldDragon', avatar: '/assets/game/avatar_1.png', playCoins: 152_000_000, bonus: 14_800_000, masked: false },
  { rank: 6, name: 'Omar_VIP', avatar: '/assets/game/avatar_2.png', playCoins: 94_100_000, bonus: 5_920_000, masked: false },
  { rank: 7, name: 'Laila_Win', avatar: '/assets/game/avatar_3.png', playCoins: 72_500_000, bonus: 5_920_000, masked: false },
  { rank: 8, name: 'Kareem_X', avatar: '/assets/game/avatar_offline.png', playCoins: 58_300_000, bonus: 5_920_000, masked: false },
];

export const SIMULATED_WINNERS = [
  { name: '✾---❥Off line,♡', avatar: '/assets/game/avatar_offline.png', baseWin: 30_000_000 },
  { name: '♡MR♡ 7BI...', avatar: '/assets/game/avatar_1.png', baseWin: 45_000_000 },
  { name: 'abid', avatar: '/assets/game/avatar_2.png', baseWin: 25_000_000 },
  { name: '...رانQسگ', avatar: '/assets/game/avatar_3.png', baseWin: 15_000_000 },
];
