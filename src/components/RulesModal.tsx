import React from 'react';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RULES_LIST = [
  'Select the play amount and option to play successfully.',
  'Each play round lasts 30 seconds. When the countdown ends, the results will be shown.',
  'If you win on the right play selection, you will win reward in corresponding multiples as a reward',
  'The more users participate in the activity, the larger the prize pool. When the prize pool reaches a certain amount, there will be a grand prize if all Fruits/Meat options come up.',
  'If all Fruits options come up at the same time, users who choose to play on Fruits will win the grand prize.',
  'If all Meat options come up at the same time, users who choose to play on Meat will win the grand prize.',
];

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end bg-black/55 backdrop-blur-[1px]"
      onClick={onClose}
    >
      {/* Faceted Emerald Full-Height Sheet matching Screenshot 3 */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-faceted-emerald relative w-full h-[94%] rounded-t-[20px] px-5 pt-4 pb-8 flex flex-col shadow-[0_-8px_30px_rgba(0,0,0,0.75)] border-t border-[#32a852]/50 overflow-y-auto"
      >
        {/* Header Row: Centered "Rules" + Top-Right Square X button */}
        <div className="relative flex items-center justify-center mb-5">
          <h2 className="text-[20px] font-bold text-[#f3f8f1] tracking-wide drop-shadow-sm">
            Rules
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Rules"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[30px] h-[28px] rounded-[6px] flex items-center justify-center text-white cursor-pointer transition-transform active:scale-90 hover:brightness-110"
            style={{
              background: 'linear-gradient(180deg, #4b8055 0%, #244f2d 100%)',
              border: '1.5px solid #84b98d',
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.35)',
            }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Exact 6 Rules Bullet Points from Screenshot 3 */}
        <ul className="space-y-5 text-[15px] leading-[1.48] text-[#eef6ed] font-normal pr-1">
          {RULES_LIST.map((rule, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="mt-[9px] w-[4px] h-[4px] rounded-full bg-[#e6f3e5] shrink-0" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
