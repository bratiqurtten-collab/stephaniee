import React, { useCallback, useState } from 'react';
import { motion } from 'motion/react';
import {
  CloudDoodle,
  HeroBunnyScene,
  SparkleDoodle,
  SunsetBunniesScene,
} from './components/DoodleIllustrations';
import {
  BurstParticle,
  CelebrationOverlay,
  FallingPetals,
  createBurstParticles,
} from './components/FloatingEffects';
import {
  FriendshipThingsSection,
  LittleMessageSection,
} from './components/LetterAndMoments';
import {
  MiniGardenSection,
  OpenWhenSection,
} from './components/GardenAndEnvelopes';
import {
  FriendshipCertificateSection,
  SillyButtonSection,
} from './components/SillyButtonAndCertificate';

export default function App() {
  const [heroJumping, setHeroJumping] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [finalSurpriseTriggered, setFinalSurpriseTriggered] = useState(false);

  const triggerCelebration = useCallback(
    (count: number, includeBunnies: boolean) => {
      const next = createBurstParticles(count, includeBunnies);
      setParticles((prev) => [...prev.slice(-24), ...next]);
      window.setTimeout(() => {
        setParticles((prev) =>
          prev.filter((item) => !next.some((n) => n.id === item.id))
        );
      }, 3600);
    },
    []
  );

  const handleHeroClick = () => {
    setHeroJumping(true);
    setHeroRevealed(true);
    triggerCelebration(22, false);

    window.setTimeout(() => {
      setHeroJumping(false);
    }, 850);

    window.setTimeout(() => {
      document.getElementById('message')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 650);
  };

  const handleFinalSurprise = () => {
    setFinalSurpriseTriggered(true);
    triggerCelebration(40, true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF4] text-[#4A352A] relative selection:bg-[#F9C8D9] selection:text-[#4A352A]">
      {/* Ambient falling flower petals */}
      <FallingPetals />

      {/* Celebration overlay for hearts, flowers, sparkles, and bunnies */}
      <CelebrationOverlay particles={particles} />

      {/* Clean 3-zone top bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#FFFBF4]/85 border-b border-[#EEDFD0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#hero"
            className="font-hand text-2xl sm:text-[26px] font-bold text-[#4A352A] whitespace-nowrap shrink-0 hover:text-[#B94F73] transition-colors"
          >
            Little Letter ♡
          </a>

          <nav
            aria-label="Letter sections"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#755B4D]"
          >
            <a
              href="#message"
              className="hover:text-[#4A352A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Message
            </a>
            <a
              href="#garden"
              className="hover:text-[#4A352A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Garden
            </a>
            <a
              href="#open-when"
              className="hover:text-[#4A352A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Open When
            </a>
            <a
              href="#certificate"
              className="hover:text-[#4A352A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Certificate
            </a>
          </nav>

          <a
            href="#final"
            className="px-4 py-1.5 rounded-full bg-[#FDE6EE] hover:bg-[#F9C8D9] border border-[#F2B5CA] text-xs sm:text-sm font-bold text-[#4A352A] transition-colors whitespace-nowrap shrink-0"
          >
            Surprise ♡
          </a>
        </div>
      </header>

      <main className="flex-1 relative z-20">
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 overflow-hidden"
        >
          {/* Floating pastel clouds */}
          <div
            className="absolute top-6 left-[6%] animate-cloud pointer-events-none opacity-85"
            aria-hidden="true"
          >
            <CloudDoodle className="w-24 sm:w-32 h-auto" />
          </div>
          <div
            className="hidden sm:block absolute top-14 right-[8%] animate-cloud pointer-events-none opacity-80"
            style={{ animationDelay: '-4.5s' }}
            aria-hidden="true"
          >
            <CloudDoodle className="w-28 h-auto" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative">
            {/* Hero Bunny & Flowers Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65 }}
              className="mb-4 sm:mb-6"
            >
              <HeroBunnyScene isJumping={heroJumping} />
            </motion.div>

            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="max-w-2xl mx-auto"
            >
              <h1 className="font-hand text-5xl sm:text-6xl md:text-7xl font-bold text-[#4A352A] leading-none mb-4 text-balance">
                Hi, friend! 🐰🌷
              </h1>

              <p className="text-lg sm:text-xl text-[#6A5144] font-semibold mb-8">
                Surprise! gw cuma mau bilang kaloooo…
              </p>

              <motion.button
                type="button"
                onClick={handleHeroClick}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#F9C8D9] hover:bg-[#F5B4CA] border-2 border-[#4A352A] text-base sm:text-lg font-extrabold text-[#4A352A] shadow-[0_6px_0_rgba(74,53,42,0.18)] active:translate-y-1 active:shadow-[0_2px_0_rgba(74,53,42,0.18)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D46B8E]"
              >
                <span>Klik kalau kamu mau tahu ♡</span>
              </motion.button>

              {heroRevealed && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm font-semibold text-[#B96280]"
                >
                  Yay! Scroll pelan-pelan ya, ada surat kecil buat kamu 🌷✨
                </motion.p>
              )}
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: A LITTLE MESSAGE */}
        <LittleMessageSection />

        {/* SECTION 3: THINGS I LIKE ABOUT OUR FRIENDSHIP */}
        <FriendshipThingsSection />

        {/* SECTION 4: MINI GARDEN */}
        <MiniGardenSection />

        {/* SECTION 5: OPEN WHEN... */}
        <OpenWhenSection />

        {/* SECTION 6: THE SILLY BUTTON */}
        <SillyButtonSection
          onFinalBloom={() => triggerCelebration(26, true)}
        />

        {/* SECTION 7: FRIENDSHIP CERTIFICATE */}
        <FriendshipCertificateSection />

        {/* FINAL SECTION: SUNSET GARDEN */}
        <section
          id="final"
          className="relative mt-8 pt-16 sm:pt-24 pb-16 px-4 sm:px-6 bg-gradient-to-b from-[#FFFBF4] via-[#FDE6EE]/75 to-[#FDE68A]/55 border-t border-[#F4D9C6] overflow-hidden"
        >
          {/* Twinkling sparkles in sunset sky */}
          <div
            className="absolute top-14 left-[14%] animate-sparkle pointer-events-none"
            aria-hidden="true"
          >
            <SparkleDoodle className="w-5 h-5" color="#F5B841" />
          </div>
          <div
            className="absolute top-24 right-[16%] animate-sparkle pointer-events-none"
            style={{ animationDelay: '1.2s' }}
            aria-hidden="true"
          >
            <SparkleDoodle className="w-5 h-5" color="#F28DAE" />
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <SunsetBunniesScene />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-6 space-y-4 max-w-xl mx-auto"
            >
              <p className="text-base sm:text-lg font-semibold text-[#755B4D]">
                That&apos;s all I wanted to say…
              </p>

              <h2 className="font-hand text-4xl sm:text-5xl md:text-[54px] font-bold text-[#4A352A] leading-tight text-balance">
                Thank you for choosing to be my friend. ♡
              </h2>

              <p className="text-base sm:text-lg text-[#5C4337]">
                Let&apos;s make more silly memories together, okay?
              </p>

              <p className="font-hand text-3xl font-bold text-[#B94F73] pt-2">
                From your slightly weird friend 🐰🌷
              </p>

              <div className="pt-6">
                <motion.button
                  type="button"
                  onClick={handleFinalSurprise}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#FFFDF9] hover:bg-[#FDE6EE] border-2 border-[#4A352A] text-base sm:text-lg font-extrabold text-[#4A352A] shadow-[0_6px_0_rgba(74,53,42,0.16)] active:translate-y-1 active:shadow-[0_2px_0_rgba(74,53,42,0.16)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D46B8E]"
                >
                  <span>One last surprise ♡</span>
                </motion.button>

                {finalSurpriseTriggered && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-sm sm:text-base font-bold text-[#9A4260]"
                  >
                    Bunga, hati, &amp; kelinci dikirim khusus buat kamu! Klik lagi kalau mau tambah 🐰🌷🌼
                  </motion.p>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="relative z-20 bg-[#FCE6B8]/45 border-t border-[#EAD4BA] py-5 px-4 text-center text-xs sm:text-sm text-[#755B4D]">
        <p>Made with warmth, silly jokes &amp; gratitude · A Little Thank You Letter 🐰🌷</p>
      </footer>
    </div>
  );
}
