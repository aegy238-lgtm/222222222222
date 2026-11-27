import React from 'react';
import { CHIP_TIERS } from '../types/game';

interface ChipTrayProps {
  selectedChipValue: number;
  onSelectChip: (value: number) => void;
}

export const ChipTray: React.FC<ChipTrayProps> = ({
  selectedChipValue,
  onSelectChip,
}) => {
  return (
    <div className="relative mx-1 -mt-1.5 z-10">
      {/* 3D Sloped Wooden / Golden Chip Tray matching Screenshot 1 */}
      <div
        className="relative rounded-b-[14px] pt-3 pb-2.5 px-3"
        style={{
          background:
            'linear-gradient(180deg, #b87b39 0%, #e7b56b 24%, #cfa058 55%, #f0c97e 88%, #b07432 100%)',
          boxShadow: 'inset 0 2px 3px rgba(255,244,200,0.5), 0 4px 10px rgba(0,0,0,0.45)',
        }}
      >
        {/* Inner dark brown chip slot track */}
        <div
          className="relative h-[44px] rounded-[7px] px-1.5 grid grid-cols-6 items-end gap-1"
          style={{
            background: 'linear-gradient(180deg, #653314 0%, #894a21 48%, #a66230 100%)',
            boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.55), 0 1px 0 rgba(255,232,175,0.65)',
          }}
        >
          {CHIP_TIERS.map((chip) => {
            const isSelected = selectedChipValue === chip.value;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => onSelectChip(chip.value)}
                aria-label={`Select ${chip.label} bet chip`}
                aria-pressed={isSelected}
                className="relative h-full flex items-end justify-center cursor-pointer focus-visible:outline-none group"
              >
                {/* Golden illuminated pedestal underneath selected chip (matches 1K in Screenshot 1!) */}
                {isSelected && (
                  <div
                    className="pointer-events-none absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-[52px] h-[28px] rounded-t-[6px]"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,248,196,0.95) 0%, rgba(242,202,115,0.85) 60%, rgba(212,163,76,0.75) 100%)',
                      clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
                      boxShadow: '0 0 14px rgba(255, 240, 160, 0.75)',
                    }}
                  />
                )}

                {/* Cropped Circular Casino Chip Sprite */}
                <img
                  src={chip.icon}
                  alt={`${chip.label} Chip`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`relative z-10 w-[46px] h-[46px] object-contain transition-all duration-150 ${
                    isSelected
                      ? '-translate-y-[15px] scale-[1.08] drop-shadow-[0_6px_8px_rgba(0,0,0,0.65)]'
                      : 'translate-y-[3px] opacity-95 group-hover:-translate-y-[3px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
