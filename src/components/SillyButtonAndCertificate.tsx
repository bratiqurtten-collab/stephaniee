import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CertificateRibbonBunny,
  DaisyDoodle,
  LetterBunnyIllustration,
  MiniPeekingBunny,
  RibbonDoodle,
  SparkleDoodle,
  TulipDoodle,
} from './DoodleIllustrations';

export function SillyButtonSection({
  onFinalBloom,
}: {
  onFinalBloom: () => void;
}) {
  const [clickCount, setClickCount] = useState(0);
  const [showBottomBunny, setShowBottomBunny] = useState(false);

  const handleSillyClick = () => {
    const next = Math.min(clickCount + 1, 3);
    setClickCount(next);

    if (next === 1) {
      setShowBottomBunny(true);
    }

    if (next === 3) {
      onFinalBloom();
    }
  };

  const handleReset = () => {
    setClickCount(0);
    setShowBottomBunny(false);
  };

  const statusText =
    clickCount === 0
      ? 'Serius, jangan dipencet ya… 👀'
      : clickCount === 1
        ? 'I told you not to click it 😭'
        : clickCount === 2
          ? 'Fine. You win. 🌷'
          : "Here's a flower for you. 🌼";

  const buttonLabel =
    clickCount === 0
      ? 'Do NOT click this button.'
      : clickCount === 1
        ? 'Okay… click me again.'
        : clickCount === 2
          ? 'Last one, promise… 🌷'
          : 'Yay! Blooming flowers & bunnies 🐰🌼';

  return (
    <section className="relative py-14 sm:py-20 px-4 sm:px-6 max-w-3xl mx-auto">
      <div className="relative rounded-[30px] bg-[#FFFDF9] border-2 border-dashed border-[#E6B8C8] p-8 sm:p-12 text-center shadow-[0_10px_28px_rgba(74,53,42,0.06)] overflow-hidden">
        <div className="flex justify-center mb-2">
          <SparkleDoodle className="w-6 h-6" color="#F7C948" />
        </div>
        <span className="text-xs sm:text-sm font-semibold text-[#B96280] tracking-wide">
          04 · Little Experiment
        </span>

        <AnimatePresence mode="wait">
          <motion.h2
            key={statusText}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="font-hand text-4xl sm:text-5xl font-bold text-[#4A352A] mt-2 mb-7"
          >
            {statusText}
          </motion.h2>
        </AnimatePresence>

        <div className="flex flex-col items-center gap-4">
          <motion.button
            type="button"
            onClick={clickCount < 3 ? handleSillyClick : onFinalBloom}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-2xl font-bold text-base sm:text-lg border-2 shadow-[0_6px_0_rgba(74,53,42,0.16)] active:translate-y-1 active:shadow-[0_2px_0_rgba(74,53,42,0.16)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D46B8E] ${
              clickCount === 0
                ? 'bg-[#F9C8D9] border-[#4A352A] text-[#4A352A] hover:bg-[#F6B8CE]'
                : clickCount === 1
                  ? 'bg-[#FEF3C7] border-[#4A352A] text-[#4A352A] hover:bg-[#FDE68A]'
                  : clickCount === 2
                    ? 'bg-[#DCE8D5] border-[#4A352A] text-[#4A352A] hover:bg-[#CBE0C0]'
                    : 'bg-[#FDE6EE] border-[#D46B8E] text-[#4A352A]'
            }`}
          >
            {buttonLabel}
          </motion.button>

          {clickCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-[#8A7062] hover:text-[#4A352A] underline underline-offset-4 cursor-pointer py-1"
            >
              Reset tombol iseng
            </button>
          )}
        </div>

        {/* Bloom of flowers and little bunnies on click 3 */}
        <AnimatePresence>
          {clickCount >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-8 pt-6 border-t border-[#4A352A]/10 flex flex-wrap items-end justify-center gap-3 sm:gap-5"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <TulipDoodle className="w-11 h-16" petalColor="#F9C8D9" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
              >
                <MiniPeekingBunny className="w-16 h-14" coatColor="#FFFDF9" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
              >
                <DaisyDoodle className="w-11 h-16" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
              >
                <MiniPeekingBunny className="w-16 h-14" coatColor="#F5E1CC" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
              >
                <TulipDoodle className="w-11 h-16" petalColor="#FDE68A" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bunny popping up from the bottom of the screen holding a flower */}
      <AnimatePresence>
        {showBottomBunny && (
          <motion.div
            initial={{ y: 180, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 180, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="fixed bottom-0 right-4 sm:right-8 z-40 flex items-end gap-2 pointer-events-auto"
          >
            <div className="mb-14 sm:mb-16 bg-[#FFFDF9] border-2 border-[#4A352A] rounded-2xl px-3.5 py-2 shadow-md max-w-[190px]">
              <p className="text-xs font-bold text-[#4A352A]">
                {clickCount === 1
                  ? 'Kan dibilang jangan diklik 😭🌷'
                  : clickCount === 2
                    ? 'Yaudah deh, nih bunganya…'
                    : 'Selamat! Dapat banyak bunga 🌼'}
              </p>
              <button
                type="button"
                onClick={() => setShowBottomBunny(false)}
                className="mt-1 text-[11px] font-semibold text-[#B96280] hover:underline cursor-pointer"
              >
                Sembunyikan kelinci
              </button>
            </div>
            <LetterBunnyIllustration className="w-24 h-28 sm:w-28 sm:h-32 drop-shadow-md" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function FriendshipCertificateSection() {
  const [friendName, setFriendName] = useState('Adzan My Ndut');

  return (
    <section
      id="certificate"
      className="py-16 sm:py-24 px-4 sm:px-6 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="relative paper-card rounded-[30px] border-2 border-[#DFC9B4] p-6 sm:p-10 md:p-14"
      >
        {/* Inner decorative scrapbook frame */}
        <div className="relative rounded-[22px] border-2 border-dashed border-[#E9C1CF] bg-[#FFFDF9]/85 p-6 sm:p-10 text-center">
          {/* Washi tape top */}
          <div
            className="washi-tape w-28 h-6 rounded-sm -rotate-2 absolute -top-3 left-1/2 -translate-x-1/2 pointer-events-none"
            aria-hidden="true"
          />

          <div className="flex justify-center mb-3 mt-1">
            <RibbonDoodle className="w-12 h-8" />
          </div>

          <h2 className="font-hand text-4xl sm:text-5xl md:text-[54px] font-bold text-[#4A352A] leading-tight">
            Official Friendship Certificate
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#5C4337]">
            This certificate proudly confirms that:
          </p>

          {/* Editable friend name slot */}
          <div className="my-5 max-w-md mx-auto">
            <label htmlFor="certificate-name" className="sr-only">
              Nama teman untuk sertifikat
            </label>
            <input
              id="certificate-name"
              type="text"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              placeholder="[NAME]"
              maxLength={32}
              className="w-full text-center font-hand text-4xl sm:text-5xl font-bold text-[#B94F73] placeholder:text-[#B94F73]/80 bg-[#FDE6EE]/40 hover:bg-[#FDE6EE]/65 focus:bg-[#FDE6EE]/75 border-b-2 border-[#D46B8E] rounded-t-xl px-4 py-2 transition-colors focus:outline-none"
            />
            <span className="block mt-1.5 text-xs text-[#8A7062]">
              Dari stephanie
            </span>
          </div>

          <p className="text-base sm:text-lg text-[#5C4337] mb-8">
            has successfully become my friend.
          </p>

          {/* Certificate details + Bunny ribbon seal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center pt-6 border-t border-[#4A352A]/10">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A7062]">
                Friendship status
              </p>
              <p
                className="text-2xl text-[#E9A93B] tracking-widest"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </p>
            </div>

            <div className="flex flex-col items-center">
              <CertificateRibbonBunny className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-xs" />
              <span className="font-hand text-lg text-[#B96280] mt-1">
                Certified Bunny Seal
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8A7062]">
                  Officially certified as
                </p>
                <p className="font-hand text-2xl sm:text-3xl font-bold text-[#4A352A]">
                  A Very Cool Human™
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8A7062]">
                  Date
                </p>
                <p className="font-hand text-2xl font-bold text-[#B94F73]">
                  Thu 26 November 2026 ♡
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
