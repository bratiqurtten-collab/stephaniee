import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MiniPeekingBunny,
  SparkleDoodle,
  TinyHeartDoodle,
} from './DoodleIllustrations';

const PETALS = [
  { left: '7%', delay: '0s', duration: '13s', color: '#F9C8D9', size: 14 },
  { left: '21%', delay: '3.5s', duration: '15s', color: '#FEF3C7', size: 12 },
  { left: '38%', delay: '1.8s', duration: '14s', color: '#FDE6EE', size: 15 },
  { left: '56%', delay: '5s', duration: '16s', color: '#F9C8D9', size: 11 },
  { left: '74%', delay: '2.2s', duration: '13.5s', color: '#DCE8D5', size: 13 },
  { left: '89%', delay: '4.1s', duration: '15.5s', color: '#FDE6EE', size: 14 },
];

export function FallingPetals() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <div
          key={idx}
          className="absolute -top-6 animate-petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 16 20"
            fill="none"
          >
            <path
              d="M8 1C12.5 4.5 15 9.5 13 14.5C11.5 18 8 19 8 19C8 19 4.5 18 3 14.5C1 9.5 3.5 4.5 8 1Z"
              fill={petal.color}
              fillOpacity="0.78"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export interface BurstParticle {
  id: number;
  x: number;
  y: number;
  kind: 'heart' | 'flower' | 'sparkle' | 'bunny';
  emoji?: string;
  scale: number;
  rotate: number;
  duration: number;
  delay: number;
}

export function createBurstParticles(
  count: number,
  includeBunnies: boolean
): BurstParticle[] {
  const kinds: BurstParticle['kind'][] = includeBunnies
    ? ['heart', 'flower', 'sparkle', 'bunny', 'flower', 'heart']
    : ['heart', 'flower', 'sparkle', 'flower'];
  const flowerEmojis = ['🌷', '🌼', '🌸', '🌱'];

  return Array.from({ length: count }, (_, i) => {
    const kind = kinds[i % kinds.length];
    return {
      id: Date.now() + i + Math.random(),
      x: 6 + ((i * 89) % 88),
      y: 12 + ((i * 53) % 76),
      kind,
      emoji: flowerEmojis[i % flowerEmojis.length],
      scale: 0.75 + ((i * 17) % 50) / 100,
      rotate: -18 + ((i * 29) % 36),
      duration: 2.3 + ((i * 13) % 10) / 10,
      delay: ((i * 7) % 15) * 0.04,
    };
  });
}

export function CelebrationOverlay({
  particles,
}: {
  particles: BurstParticle[];
}) {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {particles.map((item) => (
          <motion.div
            key={item.id}
            initial={{
              opacity: 0,
              scale: 0.3,
              y: 40,
              rotate: item.rotate - 15,
            }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.4, item.scale * 1.1, item.scale, item.scale * 0.9],
              y: [40, -30, -90, -140],
              rotate: [item.rotate - 10, item.rotate + 10, item.rotate - 6],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              ease: 'easeOut',
            }}
            style={{
              position: 'absolute',
              left: `${item.x}%`,
              top: `${item.y}%`,
            }}
          >
            {item.kind === 'heart' && (
              <TinyHeartDoodle className="w-7 h-7 drop-shadow-sm" color="#F9C8D9" />
            )}
            {item.kind === 'sparkle' && (
              <SparkleDoodle className="w-7 h-7 drop-shadow-sm" color="#F7C948" />
            )}
            {item.kind === 'flower' && (
              <span className="text-2xl sm:text-3xl drop-shadow-sm select-none">
                {item.emoji}
              </span>
            )}
            {item.kind === 'bunny' && (
              <MiniPeekingBunny className="w-14 h-12 drop-shadow-sm" />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
