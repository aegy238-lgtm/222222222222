import React from 'react';
import { ActiveScreen } from '../types/game';

interface TopHeaderProps {
  roundNumber: number;
  activeScreen: ActiveScreen;
  onOpenRecords: () => void;
  onOpenRules: () => void;
  onCloseOrBack: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  roundNumber,
  activeScreen,
  onOpenRecords,
  onOpenRules,
  onCloseOrBack,
}) => {
  return (
    <header className="relative w-full pt-1.5 pb-1 px-2.5 flex flex-col items-center select-none z-20">
      {/* Decorative scattered golden coins in dark emerald header backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 left-[22%] w-5 h-5 rounded-full opacity-55 blur-[0.5px]"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #fff5b0, #f5b92a 55%, #b5730b 100%)',
          }}
        />
        <div
          className="absolute top-0.5 right-[18%] w-5 h-5 rounded-full opacity-60 blur-[0.5px]"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #fff5b0, #f5b92a 55%, #b5730b 100%)',
          }}
        />
        <div
          className="absolute top-8 right-[29%] w-7 h-5 rounded-full opacity-75 rotate-[18deg] shadow-md"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #fff7b8, #f2b426 58%, #9e5f07 100%)',
          }}
        />
      </div>

      {/* Left utility button (Play History / Records) */}
      <button
        type="button"
        onClick={onOpenRecords}
        title="Play Records & Settings"
        aria-label="Play Records and Settings"
        className="absolute left-3 top-[28px] w-[30px] h-[28px] rounded-[6px] flex items-center justify-center transition-transform active:scale-90 hover:brightness-110 cursor-pointer z-30"
        style={{
          background: 'linear-gradient(180deg, #3c6b47 0%, #1d4227 100%)',
          border: '1.5px solid #689970',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.28), 0 2px 5px rgba(0,0,0,0.5)',
        }}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 7h14M9 7v7h6" />
        </svg>
      </button>

      {/* Right utility buttons (? Rules and X / Back) */}
      <div className="absolute right-3 top-[28px] flex items-center gap-2 z-30">
        <button
          type="button"
          onClick={onOpenRules}
          title="Game Rules"
          aria-label="Game Rules"
          className="w-[30px] h-[28px] rounded-[6px] flex items-center justify-center text-white font-extrabold text-[17px] leading-none transition-transform active:scale-90 hover:brightness-110 cursor-pointer"
          style={{
            background: 'linear-gradient(180deg, #3c6b47 0%, #1d4227 100%)',
            border: '1.5px solid #689970',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.28), 0 2px 5px rgba(0,0,0,0.5)',
          }}
        >
          ?
        </button>

        <button
          type="button"
          onClick={onCloseOrBack}
          title={activeScreen === 'LEADERBOARD' ? 'Back to Game' : 'Game Menu'}
          aria-label={activeScreen === 'LEADERBOARD' ? 'Back to Game' : 'Game Menu'}
          className="w-[30px] h-[28px] rounded-[6px] flex items-center justify-center text-white transition-transform active:scale-90 hover:brightness-110 cursor-pointer"
          style={{
            background: 'linear-gradient(180deg, #3c6b47 0%, #1d4227 100%)',
            border: '1.5px solid #689970',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.28), 0 2px 5px rgba(0,0,0,0.5)',
          }}
        >
          {activeScreen === 'LEADERBOARD' ? (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          )}
        </button>
      </div>

      {/* Arched 3D Golden "Treasure Hunter" Title SVG */}
      <div className="w-[272px] h-[44px] relative -mt-0.5 pointer-events-none">
        <svg viewBox="0 0 360 64" className="w-full h-full overflow-visible drop-shadow-[0_3px_4px_rgba(0,0,0,0.75)]">
          <defs>
            <path id="titleArc" d="M 22,52 Q 180,12 338,52" fill="none" />
            <linearGradient id="goldTitleFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff9b8" />
              <stop offset="38%" stopColor="#ffd438" />
              <stop offset="72%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fff199" />
            </linearGradient>
          </defs>
          {/* Deep emerald outer outline */}
          <text
            fontSize="36"
            fontWeight="900"
            fontFamily="'Barlow Condensed', 'Outfit', sans-serif"
            letterSpacing="1.2"
            textAnchor="middle"
            stroke="#06451b"
            strokeWidth="12"
            strokeLinejoin="round"
            paintOrder="stroke"
            fill="#06451b"
          >
            <textPath href="#titleArc" startOffset="50%">
              Treasure Hunter
            </textPath>
          </text>
          {/* Bright emerald rim stroke */}
          <text
            fontSize="36"
            fontWeight="900"
            fontFamily="'Barlow Condensed', 'Outfit', sans-serif"
            letterSpacing="1.2"
            textAnchor="middle"
            stroke="#167833"
            strokeWidth="7"
            strokeLinejoin="round"
            paintOrder="stroke"
            fill="url(#goldTitleFill)"
          >
            <textPath href="#titleArc" startOffset="50%">
              Treasure Hunter
            </textPath>
          </text>
          {/* Inner metallic golden letters */}
          <text
            fontSize="36"
            fontWeight="900"
            fontFamily="'Barlow Condensed', 'Outfit', sans-serif"
            letterSpacing="1.2"
            textAnchor="middle"
            fill="url(#goldTitleFill)"
          >
            <textPath href="#titleArc" startOffset="50%">
              Treasure Hunter
            </textPath>
          </text>
        </svg>
      </div>

      {/* Round Number Subtitle */}
      <div className="relative z-10 -mt-1.5 text-[18px] font-bold tracking-wide text-[#f6f6ee] drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)] tabular-nums">
        Round {roundNumber}
      </div>
    </header>
  );
};

export const PrizeRibbonBanner: React.FC = () => {
  return (
    <div className="relative w-[250px] h-[78px] mx-auto -mt-[42px] flex items-center justify-center pointer-events-none select-none z-20">
      <svg viewBox="0 0 320 100" className="w-full h-full overflow-visible drop-shadow-[0_5px_8px_rgba(0,0,0,0.55)]">
        <defs>
          <path id="prizeArc" d="M 62,76 Q 160,50 258,76" fill="none" />
          <linearGradient id="prizeGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7ad" />
            <stop offset="40%" stopColor="#ffcb2b" />
            <stop offset="78%" stopColor="#ef8f08" />
            <stop offset="100%" stopColor="#ffeb75" />
          </linearGradient>
          <radialGradient id="coinGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fffbd0" />
            <stop offset="55%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#b45309" />
          </radialGradient>
        </defs>

        {/* Left 3 golden stars */}
        <g fill="url(#coinGrad)" stroke="#92400e" strokeWidth="1.2">
          <polygon points="34,24 37,31 44,32 39,37 40,44 34,40 28,44 29,37 24,32 31,31" />
          <polygon points="24,45 28,54 38,55 31,61 33,71 24,66 15,71 17,61 10,55 20,54" />
          <polygon points="35,70 38,76 44,77 39,81 40,87 35,84 30,87 31,81 26,77 32,76" />
        </g>

        {/* Right 3 golden stars */}
        <g fill="url(#coinGrad)" stroke="#92400e" strokeWidth="1.2">
          <polygon points="286,24 289,31 296,32 291,37 292,44 286,40 280,44 281,37 276,32 283,31" />
          <polygon points="296,45 300,54 310,55 303,61 305,71 296,66 287,71 289,61 282,55 292,54" />
          <polygon points="285,70 288,76 294,77 289,81 290,87 285,84 280,87 281,81 276,77 282,76" />
        </g>

        {/* Floating gold coins around PRIZE */}
        <ellipse cx="68" cy="18" rx="9" ry="11" transform="rotate(-18 68 18)" fill="url(#coinGrad)" stroke="#b45309" strokeWidth="1.5" />
        <ellipse cx="250" cy="22" rx="12" ry="9" transform="rotate(-15 250 22)" fill="url(#coinGrad)" stroke="#b45309" strokeWidth="1.5" />
        <ellipse cx="70" cy="80" rx="8" ry="10" transform="rotate(24 70 80)" fill="url(#coinGrad)" stroke="#b45309" strokeWidth="1.5" />
        <ellipse cx="242" cy="84" rx="11" ry="7" transform="rotate(14 242 84)" fill="url(#coinGrad)" stroke="#b45309" strokeWidth="1.5" />

        {/* PRIZE dark green 3D backing */}
        <text
          fontSize="50"
          fontWeight="900"
          fontFamily="'Barlow Condensed', 'Outfit', sans-serif"
          letterSpacing="3"
          textAnchor="middle"
          stroke="#06451b"
          strokeWidth="18"
          strokeLinejoin="round"
          paintOrder="stroke"
          fill="#06451b"
        >
          <textPath href="#prizeArc" startOffset="50%">
            PRIZE
          </textPath>
        </text>
        {/* PRIZE emerald bevel stroke */}
        <text
          fontSize="50"
          fontWeight="900"
          fontFamily="'Barlow Condensed', 'Outfit', sans-serif"
          letterSpacing="3"
          textAnchor="middle"
          stroke="#19833a"
          strokeWidth="11"
          strokeLinejoin="round"
          paintOrder="stroke"
          fill="url(#prizeGold)"
        >
          <textPath href="#prizeArc" startOffset="50%">
            PRIZE
          </textPath>
        </text>
        {/* PRIZE golden face */}
        <text
          fontSize="50"
          fontWeight="900"
          fontFamily="'Barlow Condensed', 'Outfit', sans-serif"
          letterSpacing="3"
          textAnchor="middle"
          fill="url(#prizeGold)"
        >
          <textPath href="#prizeArc" startOffset="50%">
            PRIZE
          </textPath>
        </text>
      </svg>
    </div>
  );
};
