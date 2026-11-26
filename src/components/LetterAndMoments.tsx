import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ButterflyDoodle,
  DaisyDoodle,
  LetterBunnyIllustration,
  MiniPeekingBunny,
  RibbonDoodle,
  SparkleDoodle,
  TulipDoodle,
} from './DoodleIllustrations';

interface InteractiveWordProps {
  word: string;
  reaction: string;
  accentClass: string;
}

function InteractiveWord({ word, reaction, accentClass }: InteractiveWordProps) {
  const [popped, setPopped] = useState(false);

  const handleTrigger = () => {
    setPopped(true);
    window.setTimeout(() => setPopped(false), 1400);
  };

  return (
    <span className="relative inline-block">
      <motion.button
        type="button"
        onClick={handleTrigger}
        whileHover={{ scale: 1.06, y: -1 }}
        whileTap={{ scale: 0.96 }}
        className={`inline-block px-1.5 py-0.5 mx-0.5 rounded-lg font-bold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D46B8E] ${accentClass}`}
        aria-label={`${word} — tap for a little reaction`}
      >
        {word}
      </motion.button>
      <AnimatePresence>
        {popped && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.8 }}
            animate={{ opacity: 1, y: -26, scale: 1 }}
            exit={{ opacity: 0, y: -38, scale: 0.85 }}
            transition={{ duration: 0.35 }}
            className="absolute left-1/2 -translate-x-1/2 -top-2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-[#F6B8CE] text-xs font-bold text-[#4A352A] shadow-sm pointer-events-none z-20"
          >
            {reaction}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export function LittleMessageSection() {
  return (
    <section
      id="message"
      className="relative py-16 sm:py-24 px-4 sm:px-6 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="relative paper-card rounded-[28px] border border-[#EADBC8] p-6 sm:p-10 md:p-12"
      >
        {/* Washi tape corners */}
        <div
          className="washi-tape w-24 h-6 rounded-sm -rotate-6 absolute -top-3 left-6 sm:left-10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="washi-tape-sage w-24 h-6 rounded-sm rotate-6 absolute -top-3 right-6 sm:right-10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-[1fr_180px] gap-8 items-center">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-semibold text-[#9F6B7B] tracking-wide">
                01 · A Little Note for You
              </span>
            </div>

            <h2 className="font-hand text-4xl sm:text-5xl font-bold text-[#4A352A] mb-6 leading-tight">
              Thank You for Being My Friend 🌼
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-[#5C4337]">
              <p>
                Honestly, gw cuma mau bilang{' '}
                <InteractiveWord
                  word="makasih"
                  reaction="tulus banget 🌷"
                  accentClass="bg-[#FDE6EE] text-[#A24364] hover:bg-[#F9C8D9]"
                />
                .
              </p>

              <p>
                Makasih karena lu udah mau temenan sama gw. Makasih karena sudah
                mau{' '}
                <InteractiveWord
                  word="ngobrol"
                  reaction="always fun! ✨"
                  accentClass="bg-[#FEF3C7] text-[#8A6116] hover:bg-[#FDE68A]"
                />
                ,{' '}
                <InteractiveWord
                  word="bercanda"
                  reaction="hahaha 😆"
                  accentClass="bg-[#DCE8D5] text-[#45633C] hover:bg-[#C6DBBB]"
                />
                , dengerin{' '}
                <InteractiveWord
                  word="cerita random gw"
                  reaction="thank u for listening! 🐰"
                  accentClass="bg-[#FDE6EE] text-[#A24364] hover:bg-[#F9C8D9]"
                />
                , dan tetep mau{' '}
                <InteractiveWord
                  word="ngadepin"
                  reaction="hero behavior 💪"
                  accentClass="bg-[#FEF3C7] text-[#8A6116] hover:bg-[#FDE68A]"
                />{' '}
                tingkah gw yang kadang aneh hehe.
              </p>

              <p>
                Gw sebenernya gengsi bilangnya, tapi gw{' '}
                <InteractiveWord
                  word="senang banget"
                  reaction="100% genuine ♡"
                  accentClass="bg-[#DCE8D5] text-[#45633C] hover:bg-[#C6DBBB]"
                />{' '}
                bisa kenal terus temenan sama lu.
              </p>

              <p>
                Semoga pertemanan kita bisa terus jadi salah satu hal kecil yang
                bikin hari-hari kita lebih{' '}
                <InteractiveWord
                  word="menyenangkan"
                  reaction="yuk terus temenan! 🌼"
                  accentClass="bg-[#FDE6EE] text-[#A24364] hover:bg-[#F9C8D9]"
                />
                . 🐰🌷
              </p>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-[#8A7062] italic">
              (psst: coba sentuh atau klik kata-kata yang di-highlight warna pastel!)
            </p>
          </div>

          {/* Right side bunny holding a flower */}
          <div className="flex flex-col items-center justify-center relative">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <LetterBunnyIllustration className="w-36 h-40 sm:w-44 sm:h-48 drop-shadow-sm" />
              <div className="absolute -top-1 -right-2 animate-sparkle">
                <SparkleDoodle className="w-5 h-5" color="#F7C948" />
              </div>
            </motion.div>
            <span className="font-hand text-xl text-[#8A7062] mt-1">
              special delivery 🌷
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

interface FriendshipCardItem {
  id: string;
  emoji: string;
  title: string;
  paragraphs: string[];
  stickerNote: string;
  doodleKind: 'bunny' | 'tulip' | 'daisy' | 'ribbon' | 'butterfly' | 'sprout';
  bgClass: string;
  borderClass: string;
  petalShapeClass: string;
  bloomColor: string;
  bunnyCoat: string;
}

const FRIENDSHIP_ITEMS: FriendshipCardItem[] = [
  {
    id: 'talks',
    emoji: '🐰',
    title: 'Random Talks',
    paragraphs: [
      'Gw suka banget sama obrolan random kita. Kadang awalnya cuma ngomongin satu hal, tau-tau udah pindah ke lima topik yang nggak ada hubungannya 😭',
      'Tapi anehnya selalu nyambung.',
      'Dari obrolan nggak penting sampai cerita yang tiba-tiba serius, semuanya somehow jadi seru kalau sama lu.',
    ],
    stickerNote: 'hehe 🐰',
    doodleKind: 'bunny',
    bgClass: 'bg-[#FDE6EE]',
    borderClass: 'border-[#F4B8CD]',
    petalShapeClass: 'rounded-[40px_16px_40px_16px]',
    bloomColor: '#F9C8D9',
    bunnyCoat: '#FFFDF9',
  },
  {
    id: 'moments',
    emoji: '🌷',
    title: 'Little Moments',
    paragraphs: [
      'Kadang yang paling gw inget justru bukan hal-hal besar.',
      'Tapi obrolan kecil, ketawa random, saling ngejek, atau momen ketika kita cuma duduk dan nggak ngapa-ngapain.',
      'Hal-hal kecil kayak gitu ternyata bisa jadi kenangan yang bikin gw senyum sendiri. 🌷',
    ],
    stickerNote: 'iyaa, ini beneran',
    doodleKind: 'tulip',
    bgClass: 'bg-[#FEF3C7]',
    borderClass: 'border-[#F2D57E]',
    petalShapeClass: 'rounded-[16px_40px_16px_40px]',
    bloomColor: '#FDE68A',
    bunnyCoat: '#F7E7D4',
  },
  {
    id: 'laughs',
    emoji: '🌼',
    title: 'Laughs',
    paragraphs: [
      'Gw nggak ngerti kenapa kita bisa ketawa selama itu cuma gara-gara sesuatu yang sebenarnya nggak lucu.',
      'Kadang malah makin dilarang ketawa, makin nggak bisa berhenti. 😭',
      'Mungkin humor kita memang agak rusak. Tapi yaudah, yang penting kita bahagia. 🐰',
    ],
    stickerNote: 'jangan geer dulu 😭',
    doodleKind: 'daisy',
    bgClass: 'bg-[#DCE8D5]',
    borderClass: 'border-[#B6CEAA]',
    petalShapeClass: 'rounded-[40px_16px_40px_16px]',
    bloomColor: '#FFFDF9',
    bunnyCoat: '#FFFDF9',
  },
  {
    id: 'just-us',
    emoji: '🎀',
    title: 'Just Being Us',
    paragraphs: [
      'Gw suka karena sama lu gw nggak perlu terlalu mikirin harus keliatan kayak gimana.',
      'Bisa ngomong random. Bisa jadi aneh. Bisa bercanda receh. Bisa diem. Bisa jadi diri sendiri.',
      'Dan itu nyaman. Thank you for making friendship feel easy. 🎀',
    ],
    stickerNote: "you know it's true 🌷",
    doodleKind: 'ribbon',
    bgClass: 'bg-[#FFF3E4]',
    borderClass: 'border-[#EAC9A8]',
    petalShapeClass: 'rounded-[16px_40px_16px_40px]',
    bloomColor: '#F9C8D9',
    bunnyCoat: '#F5DFCA',
  },
  {
    id: 'listen',
    emoji: '🦋',
    title: 'Thanks for Listening',
    paragraphs: [
      'Kadang gw cuma butuh seseorang buat dengerin cerita gw tanpa harus langsung kasih solusi. Dan makasih karena lu mau dengerin.',
      'Walaupun ceritanya kadang panjang, random, muter-muter, dan mungkin bikin lu mikir: “Ini orang sebenarnya mau cerita apa sih?” 😭',
      'Makasih udah tetap dengerin.',
    ],
    stickerNote: 'friendship approved!',
    doodleKind: 'butterfly',
    bgClass: 'bg-[#FBEBF2]',
    borderClass: 'border-[#EBB8CF]',
    petalShapeClass: 'rounded-[40px_16px_40px_16px]',
    bloomColor: '#FDE6EE',
    bunnyCoat: '#FFFDF9',
  },
  {
    id: 'growing',
    emoji: '🌱',
    title: 'Growing Together',
    paragraphs: [
      'Kayaknya seru ya kalau suatu hari nanti kita bisa lihat ke belakang dan bilang, “Gila, ternyata kita udah sejauh ini.”',
      'Semoga nanti kita masih bisa saling cerita tentang hidup masing-masing, ketawa soal hal-hal random, dan saling support meskipun hidup kita terus berubah.',
      'Nggak harus selalu bareng setiap saat. Yang penting, semoga pertemanan ini tetap punya tempat kecil di hidup kita. 🌱',
    ],
    stickerNote: '*insert emotional bunny here* 🥺',
    doodleKind: 'sprout',
    bgClass: 'bg-[#E6EFE1]',
    borderClass: 'border-[#B9CFAF]',
    petalShapeClass: 'rounded-[16px_40px_16px_40px]',
    bloomColor: '#FDE68A',
    bunnyCoat: '#F7E7D4',
  },
];

function CardSmallIllustration({ kind }: { kind: FriendshipCardItem['doodleKind'] }) {
  switch (kind) {
    case 'tulip':
      return <TulipDoodle className="w-8 h-11" petalColor="#F9C8D9" />;
    case 'daisy':
      return <DaisyDoodle className="w-8 h-11" />;
    case 'ribbon':
      return <RibbonDoodle className="w-10 h-7" />;
    case 'butterfly':
      return <ButterflyDoodle className="w-9 h-9" wingColor="#FDE68A" accentColor="#F9C8D9" />;
    case 'sprout':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M18 32V16" stroke="#6E8B64" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M18 20C11 19 7 14 8 8C14 9 18 14 18 20Z"
            fill="#B8D2AD"
            stroke="#4A352A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M18 17C25 16 29 11 28 5C22 6 18 11 18 17Z"
            fill="#DCE8D5"
            stroke="#4A352A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return <MiniPeekingBunny className="w-10 h-9" coatColor="#FFFDF9" />;
  }
}

export function FriendshipThingsSection() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="flex justify-center mb-2">
          <RibbonDoodle className="w-11 h-7" />
        </div>
        <span className="text-sm font-semibold text-[#B96280] tracking-wide">
          02 · Six Little Reasons
        </span>
        <h2 className="font-hand text-4xl sm:text-5xl font-bold text-[#4A352A] mt-1 mb-2">
          Things I Like About Our Friendship
        </h2>
        <p className="text-sm sm:text-base text-[#755B4D]">
          Sentuh atau klik kartu kelopak bunga di bawah untuk melihat bunga bermekaran &amp; kelinci kecil muncul 🐇🌸
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 pt-8">
        {FRIENDSHIP_ITEMS.map((item, idx) => {
          const isOpen = activeCard === item.id;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
              onMouseEnter={() => setActiveCard(item.id)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Peeking mini bunny + sticker note + blooming flowers behind/around card */}
              <AnimatePresence>
                {isOpen && (
                  <>
                    {/* Peeking bunny from behind the top of the card */}
                    <motion.div
                      initial={{ opacity: 0, y: 24, scale: 0.8 }}
                      animate={{ opacity: 1, y: -38, scale: 1 }}
                      exit={{ opacity: 0, y: 18, scale: 0.8 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                      className="absolute left-8 top-0 z-10 pointer-events-none"
                    >
                      <MiniPeekingBunny className="w-16 h-14" coatColor={item.bunnyCoat} />
                    </motion.div>

                    {/* Cute little sticker note popping up */}
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.8, rotate: -3 }}
                      animate={{ opacity: 1, y: -22, scale: 1, rotate: 2 }}
                      exit={{ opacity: 0, y: 6, scale: 0.85 }}
                      transition={{ type: 'spring', stiffness: 340, damping: 20 }}
                      className="absolute right-4 top-0 z-30 pointer-events-none px-3 py-1.5 rounded-full bg-[#FFFDF9] border-2 border-[#4A352A] text-xs font-extrabold text-[#4A352A] shadow-sm"
                    >
                      {item.stickerNote}
                    </motion.div>

                    {/* Blooming flowers on card corners */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.2, rotate: -20 }}
                      animate={{ opacity: 1, scale: 1, rotate: -10 }}
                      exit={{ opacity: 0, scale: 0.2 }}
                      transition={{ duration: 0.3 }}
                      className="absolute -bottom-3 -left-3 z-30 pointer-events-none"
                    >
                      <TulipDoodle className="w-9 h-12 drop-shadow-xs" petalColor={item.bloomColor} />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.2, rotate: 20 }}
                      animate={{ opacity: 1, scale: 1, rotate: 12 }}
                      exit={{ opacity: 0, scale: 0.2 }}
                      transition={{ duration: 0.32, delay: 0.04 }}
                      className="absolute -bottom-3 -right-2 z-30 pointer-events-none"
                    >
                      <DaisyDoodle className="w-9 h-12 drop-shadow-xs" />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1.1 }}
                      exit={{ opacity: 0, scale: 0.4 }}
                      transition={{ duration: 0.25 }}
                      className="absolute top-3 -left-2 z-30 pointer-events-none"
                    >
                      <SparkleDoodle className="w-5 h-5" color="#F7C948" />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              <motion.button
                type="button"
                onClick={() => setActiveCard(isOpen ? null : item.id)}
                animate={{ scale: isOpen ? 1.03 : 1 }}
                transition={{ duration: 0.2 }}
                className={`relative z-20 w-full h-full text-left p-6 sm:p-7 border-2 ${item.bgClass} ${item.borderClass} ${item.petalShapeClass} shadow-[0_8px_24px_rgba(74,53,42,0.06)] cursor-pointer transition-shadow hover:shadow-[0_16px_34px_rgba(74,53,42,0.11)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D46B8E] flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl select-none" aria-hidden="true">
                        {item.emoji}
                      </span>
                      <h3 className="font-hand text-3xl font-bold text-[#4A352A] leading-none">
                        {item.title}
                      </h3>
                    </div>
                    <div className="shrink-0 opacity-90">
                      <CardSmallIllustration kind={item.doodleKind} />
                    </div>
                  </div>

                  <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#5C4337]">
                    {item.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-2.5 border-t border-[#4A352A]/10 flex items-center justify-between text-xs font-semibold text-[#755B4D]">
                  <span>{isOpen ? 'Bunga bermekaran! 🌷🐰' : 'Sentuh / klik kartu ini'}</span>
                  <span aria-hidden="true">✿</span>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
