import React, { useId } from "react";

export const Logo = ({
  size = "md",
  showText = true,
  showBadge = false,
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");

  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  const textSizes = {
    sm: "text-base font-bold",
    md: "text-lg font-bold",
    lg: "text-2xl font-bold",
    xl: "text-3xl font-extrabold",
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <div className={`relative shrink-0 ${iconSizes[size] || iconSizes.md}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible drop-shadow-md transition-transform hover:scale-105 duration-300"
          role="img"
          aria-label="RealChat logo"
        >
          <defs>
            <linearGradient
              id={`bg-${uid}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="55%" stopColor="#0d9488" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient
              id={`bubble-${uid}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e6f4f1" />
            </linearGradient>
            <radialGradient id={`shine-${uid}`} cx="25%" cy="15%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Base */}
          <rect width="100" height="100" rx="28" fill={`url(#bg-${uid})`} />
          <rect width="100" height="100" rx="28" fill={`url(#shine-${uid})`} />

          {/* Soft back bubble for depth */}
          <path
            d="M40 18H68A14 14 0 0 1 82 32V44A14 14 0 0 1 68 58H66V32A8 8 0 0 0 58 24H40Z"
            fill="#ffffff"
            fillOpacity="0.18"
          />

          {/* Main chat bubble */}
          <path
            d="M36 26H64A14 14 0 0 1 78 40V52A14 14 0 0 1 64 66H46L32 78V66H36A14 14 0 0 1 22 52V40A14 14 0 0 1 36 26Z"
            fill={`url(#bubble-${uid})`}
          />

          {/* Live typing dots */}
          {[38, 50, 62].map((cx, i) => (
            <circle key={cx} cx={cx} cy="46" r="4.5" fill="#0d9488">
              <animate
                attributeName="cy"
                values="46;41;46"
                dur="1.2s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.45;1;0.45"
                dur="1.2s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}

          {/* Live connection indicator */}
          <circle cx="78" cy="22" r="9" fill="#34d399" opacity="0.6">
            <animate
              attributeName="r"
              values="9;18"
              dur="1.8s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.6;0"
              dur="1.8s"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            cx="78"
            cy="22"
            r="9"
            fill="#22c55e"
            stroke="#ffffff"
            strokeWidth="3.5"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`${textSizes[size] || textSizes.md} tracking-tight bg-gradient-to-r from-[var(--text-primary)] via-[var(--accent-color)] to-[var(--text-primary)] bg-clip-text text-transparent`}
            >
              RealChat
            </span>
          </div>

          {showBadge && (
            <span className="text-[10px] font-medium tracking-wide text-[var(--accent-color)] flex items-center gap-1 mt-0.5">
              <span>⚡</span> powered by tahamid
            </span>
          )}
        </div>
      )}
    </div>
  );
};
