import React from 'react';

interface LogoProps {
  className?: string;
  iconSize?: number;
  showText?: boolean;
  textSize?: string;
  textColor?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = "", 
  iconSize = 28, 
  showText = true,
  textSize = "text-[22px]",
  textColor = "text-[#041e6a]"
}) => {
  return (
    <div className={`flex items-center gap-2.5 font-bold tracking-tighter ${className}`}>
      {/* Icon: The "Claritty Diamond" */}
      <div 
        className="flex-shrink-0" 
        style={{ width: iconSize, height: iconSize }}
      >
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full drop-shadow-sm"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Diamond Frame */}
          <path 
            d="M50 10 L90 50 L50 90 L10 50 Z" 
            className="fill-primary"
          />
          {/* Internal Structure (Compliance Layer) */}
          <rect 
            x="35" y="35" 
            width="30" height="30" 
            fill="white" 
            transform="rotate(45 50 50)"
          />
          {/* External Linked Nodes */}
          <rect 
            x="78" y="15" 
            width="15" height="15" 
            className="fill-primary" 
            transform="rotate(45 85.5 22.5)"
          />
          <rect 
            x="15" y="78" 
            width="15" height="15" 
            className="fill-primary/60" 
            transform="rotate(45 22.5 85.5)"
          />
        </svg>
      </div>

      {showText && (
        <div className={`${textSize} font-bold flex items-baseline leading-none`}>
          <span className={textColor}>claritty</span>
          <span className="text-primary ml-0.5">.</span>
        </div>
      )}
    </div>
  );
};
