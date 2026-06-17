import { useEffect, useRef, useState } from 'react';
import { scoreToRingOffset, scoreColor } from '@/lib/utils';

interface ScoreRingProps {
  score: number;
  size?: number;
  radius?: number;
  strokeWidth?: number;
}

export function ScoreRing({
  score,
  size = 110,
  radius = 46,
  strokeWidth = 9,
}: ScoreRingProps) {
  const ringRef = useRef<SVGCircleElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const circ = 2 * Math.PI * radius;
  const color = scoreColor(score);
  const [glowActive, setGlowActive] = useState(false);

  useEffect(() => {
    if (!ringRef.current) return;

    setGlowActive(false);

    // Animate from full offset to target
    ringRef.current.style.strokeDashoffset = String(circ);
    if (glowRef.current) {
      glowRef.current.style.strokeDashoffset = String(circ);
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!ringRef.current) return;
        const target = scoreToRingOffset(score, radius);
        ringRef.current.style.transition =
          'stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1)';
        ringRef.current.style.strokeDashoffset = String(target);

        if (glowRef.current) {
          glowRef.current.style.transition =
            'stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1)';
          glowRef.current.style.strokeDashoffset = String(target);
        }

        // Trigger pulse glow after animation finishes
        setTimeout(() => {
          setGlowActive(true);
        }, 1700);
      });
    });
  }, [score, circ, radius]);

  return (
    <div className="relative flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs>
          <filter id={`glow-${score}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F2EFE8"
          strokeWidth={strokeWidth}
        />

        {/* Glow layer (blurred duplicate) */}
        <circle
          ref={glowRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth + 4}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ}
          style={{
            transform: 'rotate(-90deg)',
            transformOrigin: 'center',
            opacity: glowActive ? 0.35 : 0,
            filter: `blur(6px)`,
            transition: 'opacity 0.6s ease',
          }}
        />

        {/* Score arc */}
        <circle
          ref={ringRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ}
          style={{
            transform: 'rotate(-90deg)',
            transformOrigin: 'center',
            filter: glowActive ? `drop-shadow(0 0 6px ${color}99)` : 'none',
            transition: glowActive ? 'filter 0.6s ease' : 'none',
          }}
        />
      </svg>

      {/* Centre label */}
      <div
        className="absolute text-center"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -62%)' }}
      >
        <div
          className="font-serif text-[32px] leading-none"
          style={{
            color,
            textShadow: glowActive ? `0 0 20px ${color}66` : 'none',
            transition: 'text-shadow 0.6s ease',
          }}
        >
          {score}
        </div>
        <div className="text-[11px] text-[var(--text3)]">/100</div>
      </div>

      <div className="text-[11px] font-semibold text-[var(--text3)] uppercase tracking-[0.06em]">
        Overall Score
      </div>
    </div>
  );
}