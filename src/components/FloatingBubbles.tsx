import React from 'react';

interface BubbleSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  tint: string;
  rim: string;
}

const AMBIENT_BUBBLES: BubbleSpec[] = [
  { id: 1, left: '4%', size: 42, duration: '21s', delay: '-4s', tint: 'rgba(221, 244, 245, 0.52)', rim: 'rgba(54, 191, 193, 0.34)' },
  { id: 2, left: '11%', size: 22, duration: '17s', delay: '-11s', tint: 'rgba(239, 233, 255, 0.55)', rim: 'rgba(54, 191, 193, 0.28)' },
  { id: 3, left: '19%', size: 58, duration: '26s', delay: '-7s', tint: 'rgba(231, 247, 240, 0.52)', rim: 'rgba(54, 191, 193, 0.30)' },
  { id: 4, left: '28%', size: 28, duration: '19s', delay: '-14s', tint: 'rgba(255, 239, 232, 0.55)', rim: 'rgba(54, 191, 193, 0.26)' },
  { id: 5, left: '38%', size: 36, duration: '24s', delay: '-2s', tint: 'rgba(221, 244, 245, 0.48)', rim: 'rgba(54, 191, 193, 0.32)' },
  { id: 6, left: '49%', size: 20, duration: '16s', delay: '-9s', tint: 'rgba(230, 240, 255, 0.58)', rim: 'rgba(54, 191, 193, 0.28)' },
  { id: 7, left: '58%', size: 50, duration: '25s', delay: '-16s', tint: 'rgba(239, 233, 255, 0.48)', rim: 'rgba(54, 191, 193, 0.30)' },
  { id: 8, left: '67%', size: 30, duration: '20s', delay: '-5s', tint: 'rgba(231, 247, 240, 0.56)', rim: 'rgba(54, 191, 193, 0.32)' },
  { id: 9, left: '76%', size: 64, duration: '28s', delay: '-19s', tint: 'rgba(221, 244, 245, 0.45)', rim: 'rgba(54, 191, 193, 0.28)' },
  { id: 10, left: '84%', size: 24, duration: '18s', delay: '-8s', tint: 'rgba(255, 239, 232, 0.54)', rim: 'rgba(54, 191, 193, 0.30)' },
  { id: 11, left: '91%', size: 44, duration: '23s', delay: '-12s', tint: 'rgba(230, 240, 255, 0.52)', rim: 'rgba(54, 191, 193, 0.34)' },
  { id: 12, left: '96%', size: 26, duration: '17s', delay: '-3s', tint: 'rgba(239, 233, 255, 0.52)', rim: 'rgba(54, 191, 193, 0.28)' },
];

export const FloatingBubbles: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {AMBIENT_BUBBLES.map((bubble) => (
        <div
          key={bubble.id}
          className="animate-bubble-rise absolute -bottom-24 rounded-full"
          style={
            {
              left: bubble.left,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, ${bubble.tint} 52%, rgba(255,255,255,0.18) 100%)`,
              border: `1.25px solid ${bubble.rim}`,
              boxShadow: 'inset -3px -4px 10px rgba(54, 191, 193, 0.14)',
              '--bubble-duration': bubble.duration,
              '--bubble-delay': bubble.delay,
            } as React.CSSProperties
          }
        >
          {/* Specular bubble highlight */}
          <span
            className="block rounded-full bg-white/85"
            style={{
              width: `${Math.max(5, Math.round(bubble.size * 0.24))}px`,
              height: `${Math.max(5, Math.round(bubble.size * 0.18))}px`,
              marginTop: `${Math.round(bubble.size * 0.18)}px`,
              marginLeft: `${Math.round(bubble.size * 0.2)}px`,
              transform: 'rotate(-25deg)',
            }}
          />
        </div>
      ))}
    </div>
  );
};
