import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DaisyDoodle,
  MiniPeekingBunny,
  SparkleDoodle,
  TulipDoodle,
} from './DoodleIllustrations';

const GARDEN_MESSAGES = [
  "I'm glad I met you 🌷",
  'Thanks for being here 🐰',
  'Friendship level: 🌷🌷🌷🌷🌷',
  '10/10 would choose you as a friend again.',
  'Please stay weird forever.',
  'Thanks for making ordinary days less boring.',
];

interface GardenFlower {
  id: number;
  type: 'tulip' | 'daisy';
  color: string;
  label: string;
}

const GARDEN_FLOWERS: GardenFlower[] = [
  { id: 0, type: 'tulip', color: '#F9C8D9', label: 'Pink tulip' },
  { id: 1, type: 'daisy', color: '#FFFDF9', label: 'White daisy' },
  { id: 2, type: 'tulip', color: '#FDE68A', label: 'Yellow tulip' },
  { id: 3, type: 'daisy', color: '#FDE6EE', label: 'Blush daisy' },
  { id: 4, type: 'tulip', color: '#F4A9C2', label: 'Rose tulip' },
  { id: 5, type: 'daisy', color: '#FFFDF9', label: 'Cream daisy' },
  { id: 6, type: 'tulip', color: '#FCD5A4', label: 'Peach tulip' },
];

export function MiniGardenSection() {
  const [selectedFlower, setSelectedFlower] = useState<number | null>(null);
  const [activeMessage, setActiveMessage] = useState<string>(
    'Klik bunga mana saja untuk memetik pesan kecil 🌸'
  );
  const [sparkleFlower, setSparkleFlower] = useState<number | null>(null);
  const [visitedIds, setVisitedIds] = useState<number[]>([]);
  const [flowerTick, setFlowerTick] = useState<Record<number, number>>({});

  const handleFlowerClick = (flowerId: number) => {
    setSelectedFlower(flowerId);
    setSparkleFlower(flowerId);
    setFlowerTick((prev) => ({ ...prev, [flowerId]: (prev[flowerId] || 0) + 1 }));

    // Pick a random message that differs from the current one
    const candidates = GARDEN_MESSAGES.filter((msg) => msg !== activeMessage);
    const randomMsg =
      candidates[Math.floor(Math.random() * candidates.length)] ||
      GARDEN_MESSAGES[flowerId % GARDEN_MESSAGES.length];
    setActiveMessage(randomMsg);

    if (!visitedIds.includes(flowerId)) {
      setVisitedIds((prev) => [...prev, flowerId]);
    }

    window.setTimeout(() => {
      setSparkleFlower((curr) => (curr === flowerId ? null : curr));
    }, 900);
  };

  const leftFlowers = GARDEN_FLOWERS.slice(0, 3);
  const rightFlowers = GARDEN_FLOWERS.slice(3, 6);
  const extraFlower = GARDEN_FLOWERS[6];

  return (
    <section id="garden" className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-sm font-semibold text-[#6E8B64] tracking-wide">
          02 · Interactive Meadow
        </span>
        <h2 className="font-hand text-4xl sm:text-5xl font-bold text-[#4A352A] mt-1">
          Every friendship needs a little garden ♡
        </h2>
      </div>

      <div className="relative rounded-[32px] bg-gradient-to-b from-[#EDF5E8] via-[#E2EEDB] to-[#D4E4CA] border-2 border-[#C2D6B7] p-6 sm:p-10 shadow-[0_12px_32px_rgba(74,53,42,0.07)] overflow-hidden">
        {/* Soft clouds in garden background */}
        <div
          className="absolute top-4 left-8 w-24 h-8 rounded-full bg-white/60 blur-[1px] animate-cloud pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-8 right-12 w-32 h-9 rounded-full bg-white/55 blur-[1px] animate-cloud pointer-events-none"
          style={{ animationDelay: '-4s' }}
          aria-hidden="true"
        />

        {/* Speech bubble displaying flower note */}
        <div className="relative z-20 flex justify-center mb-8 sm:mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMessage}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="relative bg-[#FFFDF9] border-2 border-[#E6D5C3] rounded-2xl px-6 py-4 max-w-md text-center shadow-sm"
            >
              <p className="font-hand text-2xl sm:text-3xl font-bold text-[#4A352A] leading-snug">
                {activeMessage}
              </p>
              <span
                className="block mt-1 text-xs font-semibold text-[#7E9674] tabular-nums"
              >
                {visitedIds.length} / {GARDEN_FLOWERS.length} bunga disentuh
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Garden row: flowers + central bunny + flowers */}
        <div className="relative z-20 flex flex-wrap items-end justify-center gap-3 sm:gap-5 md:gap-6 pt-2 pb-4">
          {leftFlowers.map((flower) => (
            <GardenFlowerButton
              key={flower.id}
              flower={flower}
              isSelected={selectedFlower === flower.id}
              showSparkle={sparkleFlower === flower.id}
              tick={flowerTick[flower.id] || 0}
              onClick={() => handleFlowerClick(flower.id)}
            />
          ))}

          {/* Center bunny sitting in the garden */}
          <div className="flex flex-col items-center mx-2 sm:mx-4">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <MiniPeekingBunny className="w-24 h-20 sm:w-28 sm:h-24 drop-shadow-sm" />
            </motion.div>
            <div className="w-24 h-3 rounded-full bg-[#B7CCA9] -mt-2" aria-hidden="true" />
          </div>

          {rightFlowers.map((flower) => (
            <GardenFlowerButton
              key={flower.id}
              flower={flower}
              isSelected={selectedFlower === flower.id}
              showSparkle={sparkleFlower === flower.id}
              tick={flowerTick[flower.id] || 0}
              onClick={() => handleFlowerClick(flower.id)}
            />
          ))}

          <GardenFlowerButton
            key={extraFlower.id}
            flower={extraFlower}
            isSelected={selectedFlower === extraFlower.id}
            showSparkle={sparkleFlower === extraFlower.id}
            tick={flowerTick[extraFlower.id] || 0}
            onClick={() => handleFlowerClick(extraFlower.id)}
          />
        </div>
      </div>
    </section>
  );
}

function GardenFlowerButton({
  flower,
  isSelected,
  showSparkle,
  tick,
  onClick,
}: {
  flower: GardenFlower;
  isSelected: boolean;
  showSparkle: boolean;
  tick: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      key={tick}
      initial={tick > 0 ? { rotate: -14, scale: 1.12 } : false}
      animate={{ rotate: [0, 9, -7, 4, 0], scale: 1 }}
      whileHover={{ y: -6, scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.55 }}
      aria-label={`Click ${flower.label} for a sweet friendship note`}
      className={`relative p-2 rounded-2xl cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D46B8E] ${
        isSelected ? 'bg-white/60 ring-2 ring-[#F6B8CE]' : 'hover:bg-white/40'
      }`}
    >
      <AnimatePresence>
        {showSparkle && (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.4, y: 8 }}
              animate={{ opacity: 1, scale: 1.15, y: -16 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6 }}
              className="absolute -top-2 -left-1 pointer-events-none"
            >
              <SparkleDoodle className="w-5 h-5" color="#F7C948" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.4, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: -18 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="absolute -top-3 right-0 pointer-events-none"
            >
              <SparkleDoodle className="w-4 h-4" color="#F28DAE" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {flower.type === 'tulip' ? (
        <TulipDoodle className="w-12 h-16 sm:w-14 sm:h-20" petalColor={flower.color} />
      ) : (
        <DaisyDoodle className="w-12 h-16 sm:w-14 sm:h-20" petalColor={flower.color} />
      )}
    </motion.button>
  );
}

interface EnvelopeItem {
  id: string;
  emoji: string;
  title: string;
  envelopeColor: string;
  flapColor: string;
  borderColor: string;
  message: string;
  signoff: string;
}

const ENVELOPES: EnvelopeItem[] = [
  {
    id: 'sad',
    emoji: '🥺',
    title: "When you're sad",
    envelopeColor: 'bg-[#FDE6EE]',
    flapColor: '#F9C8D9',
    borderColor: 'border-[#F2B5CA]',
    message:
      "Hey, it's okay.\nYou don't have to have everything figured out today.\nTake a little break, breathe, and remember that someone is rooting for you. 🐰🌷",
    signoff: '— sending a warm virtual pat pat',
  },
  {
    id: 'tired',
    emoji: '😴',
    title: "When you're tired",
    envelopeColor: 'bg-[#FEF3C7]',
    flapColor: '#FDE68A',
    borderColor: 'border-[#EED27E]',
    message:
      "You've worked really hard today.\nIt's totally fine to pause, grab your favorite snack, drink some water, and sleep early.\nRest up well, okay? ☁️🌼",
    signoff: '— proud of you for trying your best',
  },
  {
    id: 'badday',
    emoji: '🌧️',
    title: 'When you had a bad day',
    envelopeColor: 'bg-[#DCE8D5]',
    flapColor: '#C5D9BA',
    borderColor: 'border-[#AFC9A2]',
    message:
      "Ugh, bad days really don't deserve a sequel.\nWhenever you want to rant, complain, or talk about literally anything random, I'm right here ready to listen! 🌱🐰",
    signoff: '— your official rant buddy',
  },
  {
    id: 'silly',
    emoji: '😂',
    title: 'When you need something silly',
    envelopeColor: 'bg-[#FFF0E0]',
    flapColor: '#FAD9B8',
    borderColor: 'border-[#EAC19B]',
    message:
      'Congratulations!\nYou have officially been selected as my friend.\nUnfortunately, there is no cancellation button.\nGood luck. 🐰',
    signoff: '— terms & conditions apply forever hehe',
  },
  {
    id: 'reminder',
    emoji: '🌷',
    title: 'When you need a reminder',
    envelopeColor: 'bg-[#FBEBF2]',
    flapColor: '#F5CCE0',
    borderColor: 'border-[#EAB6CE]',
    message:
      "Just a tiny reminder that you bring so much warmth and fun to the people around you.\nThanks for being such a genuine, wonderful friend to have around! ✨🌷",
    signoff: '— grateful for you always',
  },
];

export function OpenWhenSection() {
  const [openId, setOpenId] = useState<string | null>('sad');

  const activeEnvelope = ENVELOPES.find((e) => e.id === openId) || null;

  return (
    <section id="open-when" className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-sm font-semibold text-[#B96280] tracking-wide">
          03 · Little Paper Envelopes
        </span>
        <h2 className="font-hand text-4xl sm:text-5xl font-bold text-[#4A352A] mt-1 mb-2">
          Open When You Need a Little Smile 💌
        </h2>
        <p className="text-sm sm:text-base text-[#755B4D]">
          Pilih satu amplop kecil di bawah untuk membuka surat rahasianya
        </p>
      </div>

      {/* Row of clickable envelopes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-8">
        {ENVELOPES.map((env) => {
          const isOpen = openId === env.id;

          return (
            <motion.button
              key={env.id}
              type="button"
              onClick={() => setOpenId(isOpen ? null : env.id)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              aria-expanded={isOpen}
              className={`relative text-center rounded-2xl border-2 p-5 pt-10 transition-all cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D46B8E] ${
                env.envelopeColor
              } ${env.borderColor} ${
                isOpen
                  ? 'ring-2 ring-[#D46B8E]/40 shadow-[0_12px_24px_rgba(74,53,42,0.1)]'
                  : 'shadow-sm hover:shadow-md'
              }`}
            >
              {/* Animated envelope top flap */}
              <motion.svg
                viewBox="0 0 200 64"
                preserveAspectRatio="none"
                className="absolute top-0 left-0 w-full h-11 pointer-events-none origin-top"
                animate={{ scaleY: isOpen ? -0.45 : 1, opacity: isOpen ? 0.55 : 1 }}
                transition={{ duration: 0.3 }}
                aria-hidden="true"
              >
                <polygon
                  points="0,0 200,0 100,58"
                  fill={env.flapColor}
                  stroke="#4A352A"
                  strokeOpacity="0.16"
                  strokeWidth="2"
                />
              </motion.svg>

              {/* Cute sticker seal */}
              <div className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#4A352A]/15 shadow-xs mb-2 text-xl">
                <span aria-hidden="true">{env.emoji}</span>
              </div>

              <h3 className="font-bold text-sm sm:text-[15px] text-[#4A352A] leading-snug">
                {env.title}
              </h3>

              <span className="block mt-2 text-xs font-semibold text-[#755B4D]">
                {isOpen ? 'Opened ✿' : 'Tap to open'}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Opened letter card */}
      <AnimatePresence mode="wait">
        {activeEnvelope && (
          <motion.div
            key={activeEnvelope.id}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-2xl mx-auto paper-card rounded-[26px] border-2 border-[#E8D5C3] p-6 sm:p-9"
          >
            <div
              className="washi-tape-yellow w-24 h-5 rounded-sm -rotate-3 absolute -top-2.5 left-1/2 -translate-x-1/2 pointer-events-none"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-[#4A352A]/10">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl" aria-hidden="true">
                  {activeEnvelope.emoji}
                </span>
                <h3 className="font-hand text-3xl font-bold text-[#4A352A]">
                  {activeEnvelope.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#755B4D] hover:bg-[#FDE6EE] cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                Tutup amplop
              </button>
            </div>

            <p className="whitespace-pre-line text-base sm:text-lg leading-relaxed text-[#4A352A]">
              {activeEnvelope.message}
            </p>

            <p className="font-hand text-2xl text-[#B96280] mt-5 text-right">
              {activeEnvelope.signoff}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
