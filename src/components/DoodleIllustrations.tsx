import React from 'react';
import { motion } from 'motion/react';

export function SparkleDoodle({
  className = 'w-5 h-5',
  color = '#F5B841',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2C12.5 7.5 16.5 11.5 22 12C16.5 12.5 12.5 16.5 12 22C11.5 16.5 7.5 12.5 2 12C7.5 11.5 11.5 7.5 12 2Z"
        fill={color}
      />
    </svg>
  );
}

export function TinyHeartDoodle({
  className = 'w-5 h-5',
  color = '#F28DAE',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 20.5C12 20.5 4 14.8 4 8.9C4 6.1 6.2 4 8.8 4C10.4 4 11.5 4.8 12 5.9C12.5 4.8 13.6 4 15.2 4C17.8 4 20 6.1 20 8.9C20 14.8 12 20.5 12 20.5Z"
        fill={color}
        stroke="#4A352A"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RibbonDoodle({ className = 'w-10 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 42" fill="none" className={className} aria-hidden="true">
      <path
        d="M27 21C19 10 8 8 6 16C4 24 14 28 27 22Z"
        fill="#F9C8D9"
        stroke="#4A352A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M37 21C45 10 56 8 58 16C60 24 50 28 37 22Z"
        fill="#F9C8D9"
        stroke="#4A352A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M28 24L20 38L26 35L30 25"
        fill="#F6B8CE"
        stroke="#4A352A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 24L44 38L38 35L34 25"
        fill="#F6B8CE"
        stroke="#4A352A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="21" r="5" fill="#FDE6EE" stroke="#4A352A" strokeWidth="2" />
    </svg>
  );
}

export function CloudDoodle({ className = 'w-24 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 60" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 48H86C95 48 101 41 101 33C101 25.5 95 20 87.5 19.5C85 11 77 5 67.5 5C59 5 51.5 9.8 48 17C45.5 15.5 42.5 14.5 39 14.5C29.5 14.5 22 22 22 31C15 32 10 37 10 42.5C10 46 14 48 24 48Z"
        fill="#FFFDF9"
        stroke="#E6D8CC"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ButterflyDoodle({
  className = 'w-9 h-9',
  wingColor = '#FDE68A',
  accentColor = '#F9C8D9',
}: {
  className?: string;
  wingColor?: string;
  accentColor?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M23 24C16 11 5 11 6 20C7 26 15 27 22 25Z"
        fill={wingColor}
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M25 24C32 11 43 11 42 20C41 26 33 27 26 25Z"
        fill={wingColor}
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M23 26C16 26 10 32 13 37C16 41 22 35 23 27Z"
        fill={accentColor}
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M25 26C32 26 38 32 35 37C32 41 26 35 25 27Z"
        fill={accentColor}
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M24 18V35" stroke="#4A352A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 18C22 14 19 13 18 13" stroke="#4A352A" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 18C26 14 29 13 30 13" stroke="#4A352A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function TulipDoodle({
  className = 'w-12 h-16',
  petalColor = '#F9C8D9',
}: {
  className?: string;
  petalColor?: string;
}) {
  return (
    <svg viewBox="0 0 60 84" fill="none" className={className} aria-hidden="true">
      <path d="M30 39V79" stroke="#7B9971" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M30 68C22 65 17 58 18 50C24 52 29 59 30 68Z"
        fill="#B8D2AD"
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M30 63C38 60 43 53 42 45C36 47 31 54 30 63Z"
        fill="#DCE8D5"
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M17 24C17 34 22 41 30 41C38 41 43 34 43 24C43 17 39 11 36 16L30 9L24 16C21 11 17 17 17 24Z"
        fill={petalColor}
        stroke="#4A352A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M24 16C26 23 28 32 30 40"
        stroke="#4A352A"
        strokeWidth="1.2"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
      <path
        d="M36 16C34 23 32 32 30 40"
        stroke="#4A352A"
        strokeWidth="1.2"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DaisyDoodle({
  className = 'w-12 h-16',
  petalColor = '#FFFDF9',
  centerColor = '#FDE68A',
}: {
  className?: string;
  petalColor?: string;
  centerColor?: string;
}) {
  return (
    <svg viewBox="0 0 60 84" fill="none" className={className} aria-hidden="true">
      <path d="M30 36V79" stroke="#7B9971" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M30 66C22 64 17 57 19 49C25 52 29 58 30 66Z"
        fill="#DCE8D5"
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <g transform="translate(30,24)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-12"
            rx="5.2"
            ry="9.5"
            transform={`rotate(${angle})`}
            fill={petalColor}
            stroke="#4A352A"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="0" cy="0" r="7.5" fill={centerColor} stroke="#4A352A" strokeWidth="1.6" />
        <circle cx="-2" cy="-1.5" r="1" fill="#4A352A" />
        <circle cx="2" cy="-1.5" r="1" fill="#4A352A" />
        <path d="M-2 2C-1 3.5 1 3.5 2 2" stroke="#4A352A" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function HeroBunnyScene({ isJumping }: { isJumping: boolean }) {
  return (
    <div className="relative w-full max-w-[440px] mx-auto select-none">
      {/* Floating butterflies */}
      <div className="absolute -top-2 left-6 sm:left-10 animate-flutter pointer-events-none z-20">
        <ButterflyDoodle className="w-9 h-9" wingColor="#FDE68A" accentColor="#F9C8D9" />
      </div>
      <div
        className="absolute top-10 right-4 sm:right-8 animate-flutter pointer-events-none z-20"
        style={{ animationDelay: '-2.8s' }}
      >
        <ButterflyDoodle className="w-7 h-7" wingColor="#FDE6EE" accentColor="#DCE8D5" />
      </div>

      {/* Random twinkling sparkles */}
      <div className="absolute top-4 right-16 animate-sparkle pointer-events-none">
        <SparkleDoodle className="w-5 h-5" color="#F7C948" />
      </div>
      <div
        className="absolute bottom-14 left-4 animate-sparkle pointer-events-none"
        style={{ animationDelay: '1.1s' }}
      >
        <SparkleDoodle className="w-4 h-4" color="#F49DBB" />
      </div>
      <div
        className="absolute top-1/2 right-2 animate-sparkle pointer-events-none"
        style={{ animationDelay: '0.6s' }}
      >
        <SparkleDoodle className="w-4 h-4" color="#97B58C" />
      </div>

      <svg
        viewBox="0 0 420 340"
        fill="none"
        className="w-full h-auto drop-shadow-sm"
        role="img"
        aria-label="Cute white bunny sitting happily among swaying tulips and daisies"
      >
        {/* Soft pastel meadow mound */}
        <ellipse cx="210" cy="296" rx="175" ry="34" fill="#DCE8D5" />
        <ellipse cx="210" cy="292" rx="145" ry="24" fill="#E9F2E3" />

        {/* Back swaying flowers */}
        <g className="animate-sway" style={{ transformOrigin: '86px 282px' }}>
          <path d="M86 282C84 252 80 230 76 208" stroke="#7B9971" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M84 260C74 254 68 245 70 236C78 240 83 248 84 260Z" fill="#B8D2AD" stroke="#4A352A" strokeWidth="1.6" />
          <path
            d="M64 196C64 206 69 213 76 213C83 213 88 206 88 196C88 189 84 184 81 188L76 181L71 188C68 184 64 189 64 196Z"
            fill="#F9C8D9"
            stroke="#4A352A"
            strokeWidth="1.8"
          />
        </g>

        <g className="animate-sway-alt" style={{ transformOrigin: '332px 282px' }}>
          <path d="M332 282C336 254 340 234 344 212" stroke="#7B9971" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M335 258C346 252 351 244 349 235C341 238 336 247 335 258Z" fill="#B8D2AD" stroke="#4A352A" strokeWidth="1.6" />
          <g transform="translate(345,204)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-10"
                rx="4.8"
                ry="8.5"
                transform={`rotate(${a})`}
                fill="#FFFDF9"
                stroke="#4A352A"
                strokeWidth="1.5"
              />
            ))}
            <circle cx="0" cy="0" r="6.5" fill="#FDE68A" stroke="#4A352A" strokeWidth="1.5" />
          </g>
        </g>

        {/* Main cute sitting bunny */}
        <motion.g
          animate={
            isJumping
              ? { y: [0, -34, 0, -18, 0], scaleY: [1, 1.06, 0.94, 1.03, 1] }
              : { y: [0, -4, 0] }
          }
          transition={
            isJumping
              ? { duration: 0.75, ease: 'easeOut' }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          {/* Shadow under bunny */}
          <ellipse cx="210" cy="288" rx="58" ry="12" fill="#C7D7BF" opacity="0.7" />

          {/* Fluffy tail */}
          <circle cx="262" cy="256" r="16" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2.2" />

          {/* Left ear */}
          <g transform="rotate(-12 178 130)">
            <ellipse cx="178" cy="108" rx="18" ry="52" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2.2" />
            <ellipse cx="178" cy="112" rx="9.5" ry="35" fill="#FDE6EE" />
          </g>

          {/* Right ear */}
          <g transform="rotate(14 238 128)">
            <ellipse cx="238" cy="108" rx="18" ry="52" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2.2" />
            <ellipse cx="238" cy="112" rx="9.5" ry="35" fill="#FDE6EE" />
          </g>

          {/* Little ribbon behind ear */}
          <g transform="translate(232, 134) rotate(16)">
            <path d="M0 0C-10 -8 -18 -4 -16 4C-14 10 -4 8 0 2Z" fill="#F9C8D9" stroke="#4A352A" strokeWidth="1.8" />
            <path d="M2 0C12 -8 20 -4 18 4C16 10 6 8 2 2Z" fill="#F9C8D9" stroke="#4A352A" strokeWidth="1.8" />
            <circle cx="1" cy="1" r="3.5" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
          </g>

          {/* Body */}
          <path
            d="M158 242C158 204 176 184 210 184C244 184 262 204 262 242C262 272 242 284 210 284C178 284 158 272 158 242Z"
            fill="#FFFDF9"
            stroke="#4A352A"
            strokeWidth="2.2"
          />
          {/* Soft belly */}
          <ellipse cx="210" cy="248" rx="30" ry="26" fill="#FFF6EC" />

          {/* Head */}
          <ellipse cx="210" cy="168" rx="54" ry="44" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2.2" />

          {/* Rosy cheeks */}
          <ellipse cx="172" cy="176" rx="10" ry="6.5" fill="#F9C8D9" opacity="0.85" />
          <ellipse cx="248" cy="176" rx="10" ry="6.5" fill="#F9C8D9" opacity="0.85" />

          {/* Blinking eyes */}
          <g className="animate-blink">
            <circle cx="187" cy="164" r="5" fill="#4A352A" />
            <circle cx="185.5" cy="162" r="1.7" fill="#FFFDF9" />
            <circle cx="233" cy="164" r="5" fill="#4A352A" />
            <circle cx="231.5" cy="162" r="1.7" fill="#FFFDF9" />
          </g>

          {/* Cute nose & mouth */}
          <ellipse cx="210" cy="172" rx="4.2" ry="3" fill="#F28DAE" />
          <path
            d="M203 177C205 181 208.5 180 210 176.5C211.5 180 215 181 217 177"
            stroke="#4A352A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Little paws */}
          <ellipse cx="186" cy="236" rx="13" ry="10" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="234" cy="236" rx="13" ry="10" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="180" cy="278" rx="16" ry="9" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="240" cy="278" rx="16" ry="9" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />

          {/* Tiny daisy held in paw */}
          <path d="M182 238L168 212" stroke="#7B9971" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="translate(166, 208)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-7"
                rx="3.4"
                ry="6"
                transform={`rotate(${a})`}
                fill="#FDE6EE"
                stroke="#4A352A"
                strokeWidth="1.3"
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#FDE68A" stroke="#4A352A" strokeWidth="1.3" />
          </g>
        </motion.g>

        {/* Foreground little tulips & leaves */}
        <g className="animate-sway-alt" style={{ transformOrigin: '122px 298px' }}>
          <path d="M122 298C120 278 117 265 114 252" stroke="#7B9971" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M104 242C104 250 108 256 114 256C120 256 124 250 124 242C124 236 121 232 118 236L114 230L110 236C107 232 104 236 104 242Z"
            fill="#FDE68A"
            stroke="#4A352A"
            strokeWidth="1.6"
          />
        </g>

        <g className="animate-sway" style={{ transformOrigin: '296px 298px' }}>
          <path d="M296 298C299 278 302 265 305 252" stroke="#7B9971" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M295 242C295 250 299 256 305 256C311 256 315 250 315 242C315 236 312 232 309 236L305 230L301 236C298 232 295 236 295 242Z"
            fill="#F9C8D9"
            stroke="#4A352A"
            strokeWidth="1.6"
          />
        </g>

        {/* Small grass tufts */}
        <path d="M148 292L144 282M152 292L153 280M156 292L161 284" stroke="#7B9971" strokeWidth="2" strokeLinecap="round" />
        <path d="M266 292L263 283M271 292L272 281M276 292L281 284" stroke="#7B9971" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function LetterBunnyIllustration({ className = 'w-32 h-36' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 180"
      fill="none"
      className={className}
      role="img"
      aria-label="Cute bunny holding a pink tulip"
    >
      <ellipse cx="80" cy="162" rx="44" ry="8" fill="#E8D8CA" opacity="0.55" />
      {/* Ears */}
      <g transform="rotate(-10 62 48)">
        <ellipse cx="62" cy="44" rx="12" ry="32" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
        <ellipse cx="62" cy="47" rx="6" ry="20" fill="#FDE6EE" />
      </g>
      <g transform="rotate(10 98 48)">
        <ellipse cx="98" cy="44" rx="12" ry="32" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
        <ellipse cx="98" cy="47" rx="6" ry="20" fill="#FDE6EE" />
      </g>
      {/* Body */}
      <path
        d="M46 130C46 106 58 94 80 94C102 94 114 106 114 130C114 150 100 160 80 160C60 160 46 150 46 130Z"
        fill="#FFFDF9"
        stroke="#4A352A"
        strokeWidth="2"
      />
      {/* Head */}
      <ellipse cx="80" cy="82" rx="36" ry="30" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
      {/* Cheeks */}
      <ellipse cx="55" cy="88" rx="6.5" ry="4" fill="#F9C8D9" />
      <ellipse cx="105" cy="88" rx="6.5" ry="4" fill="#F9C8D9" />
      {/* Eyes */}
      <g className="animate-blink">
        <circle cx="66" cy="80" r="3.6" fill="#4A352A" />
        <circle cx="65" cy="78.8" r="1.2" fill="#FFFDF9" />
        <circle cx="94" cy="80" r="3.6" fill="#4A352A" />
        <circle cx="93" cy="78.8" r="1.2" fill="#FFFDF9" />
      </g>
      {/* Nose & smile */}
      <ellipse cx="80" cy="85" rx="3" ry="2" fill="#F28DAE" />
      <path
        d="M75 89C76.5 92 79 91 80 88.5C81 91 83.5 92 85 89"
        stroke="#4A352A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Tulip held in paws */}
      <path d="M98 130L122 86" stroke="#7B9971" strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M112 72C112 81 116 88 123 88C130 88 134 81 134 72C134 65 130 61 127 65L123 59L119 65C116 61 112 65 112 72Z"
        fill="#F9C8D9"
        stroke="#4A352A"
        strokeWidth="1.8"
      />
      {/* Paws */}
      <ellipse cx="66" cy="126" rx="9" ry="7" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
      <ellipse cx="94" cy="126" rx="9" ry="7" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
    </svg>
  );
}

export function MiniPeekingBunny({
  className = 'w-16 h-14',
  coatColor = '#FFFDF9',
}: {
  className?: string;
  coatColor?: string;
}) {
  return (
    <svg viewBox="0 0 90 74" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="24" rx="8" ry="20" transform="rotate(-10 32 24)" fill={coatColor} stroke="#4A352A" strokeWidth="2" />
      <ellipse cx="32" cy="26" rx="4" ry="12" transform="rotate(-10 32 26)" fill="#FDE6EE" />
      <ellipse cx="58" cy="24" rx="8" ry="20" transform="rotate(10 58 24)" fill={coatColor} stroke="#4A352A" strokeWidth="2" />
      <ellipse cx="58" cy="26" rx="4" ry="12" transform="rotate(10 58 26)" fill="#FDE6EE" />
      <path
        d="M18 68C18 46 29 36 45 36C61 36 72 46 72 68"
        fill={coatColor}
        stroke="#4A352A"
        strokeWidth="2"
      />
      <ellipse cx="29" cy="56" rx="4.5" ry="3" fill="#F9C8D9" />
      <ellipse cx="61" cy="56" rx="4.5" ry="3" fill="#F9C8D9" />
      <circle cx="35" cy="51" r="2.8" fill="#4A352A" />
      <circle cx="55" cy="51" r="2.8" fill="#4A352A" />
      <ellipse cx="45" cy="55" rx="2.5" ry="1.8" fill="#F28DAE" />
      <path d="M41 58C42.5 60 44.5 59.5 45 57.5C45.5 59.5 47.5 60 49 58" stroke="#4A352A" strokeWidth="1.4" strokeLinecap="round" />
      {/* Little paws resting */}
      <ellipse cx="26" cy="68" rx="7" ry="4.5" fill={coatColor} stroke="#4A352A" strokeWidth="1.8" />
      <ellipse cx="64" cy="68" rx="7" ry="4.5" fill={coatColor} stroke="#4A352A" strokeWidth="1.8" />
    </svg>
  );
}

export function CertificateRibbonBunny({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role="img"
      aria-label="Official bunny seal wearing a small pink ribbon"
    >
      {/* Scalloped stamp circle */}
      <circle cx="60" cy="60" r="52" fill="#FDE6EE" stroke="#D46B8E" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="60" cy="60" r="44" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.6" />
      {/* Bunny ears */}
      <ellipse cx="49" cy="34" rx="6.5" ry="16" transform="rotate(-10 49 34)" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
      <ellipse cx="49" cy="35" rx="3" ry="10" transform="rotate(-10 49 35)" fill="#F9C8D9" />
      <ellipse cx="71" cy="34" rx="6.5" ry="16" transform="rotate(10 71 34)" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
      <ellipse cx="71" cy="35" rx="3" ry="10" transform="rotate(10 71 35)" fill="#F9C8D9" />
      {/* Head */}
      <ellipse cx="60" cy="56" rx="22" ry="18" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
      <ellipse cx="46" cy="60" rx="4" ry="2.5" fill="#F9C8D9" />
      <ellipse cx="74" cy="60" rx="4" ry="2.5" fill="#F9C8D9" />
      <circle cx="52" cy="55" r="2.4" fill="#4A352A" />
      <circle cx="68" cy="55" r="2.4" fill="#4A352A" />
      <ellipse cx="60" cy="59" rx="2" ry="1.4" fill="#F28DAE" />
      <path d="M56.5 62C58 64 59.5 63.5 60 61.5C60.5 63.5 62 64 63.5 62" stroke="#4A352A" strokeWidth="1.3" strokeLinecap="round" />
      {/* Little ribbon bow on collar */}
      <path d="M57 76L46 70V82L57 76Z" fill="#F9C8D9" stroke="#4A352A" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M63 76L74 70V82L63 76Z" fill="#F9C8D9" stroke="#4A352A" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="60" cy="76" r="3.2" fill="#FDE68A" stroke="#4A352A" strokeWidth="1.5" />
    </svg>
  );
}

export function SunsetBunniesScene() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto select-none">
      <svg
        viewBox="0 0 520 260"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Two little bunnies sitting side by side in a flower garden at sunset"
      >
        <defs>
          <radialGradient id="sunsetGlow" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FDE6EE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FDE6EE" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm sunset sun & glow */}
        <circle cx="260" cy="140" r="120" fill="url(#sunsetGlow)" />
        <circle cx="260" cy="148" r="46" fill="#FDE68A" opacity="0.9" />

        {/* Rolling sunset flower meadow */}
        <path
          d="M0 196C95 162 190 170 265 178C345 186 435 164 520 192V260H0V196Z"
          fill="#C5D8BC"
        />
        <path
          d="M0 212C115 185 215 198 300 198C390 198 455 186 520 210V260H0V212Z"
          fill="#DCE8D5"
        />

        {/* Bunny 1 (White bunny on left) */}
        <g transform="translate(178, 102)">
          <ellipse cx="40" cy="96" rx="28" ry="7" fill="#B5C9AD" opacity="0.6" />
          <ellipse cx="28" cy="24" rx="8.5" ry="26" transform="rotate(-10 28 24)" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="28" cy="25" rx="4.2" ry="16" transform="rotate(-10 28 25)" fill="#FDE6EE" />
          <ellipse cx="50" cy="24" rx="8.5" ry="26" transform="rotate(8 50 24)" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="50" cy="25" rx="4.2" ry="16" transform="rotate(8 50 25)" fill="#FDE6EE" />
          <circle cx="14" cy="84" r="8" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
          <path d="M18 74C18 55 26 46 40 46C54 46 62 55 62 74C62 90 54 96 40 96C26 96 18 90 18 74Z" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="40" cy="48" rx="24" ry="20" fill="#FFFDF9" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="26" cy="52" rx="4.5" ry="2.8" fill="#F9C8D9" />
          <ellipse cx="54" cy="52" rx="4.5" ry="2.8" fill="#F9C8D9" />
          <g className="animate-blink">
            <circle cx="32" cy="47" r="2.6" fill="#4A352A" />
            <circle cx="48" cy="47" r="2.6" fill="#4A352A" />
          </g>
          <path d="M37 52C38.5 54 41.5 54 43 52" stroke="#4A352A" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Bunny 2 (Light brown / cream-latte bunny on right) */}
        <g transform="translate(262, 106)">
          <ellipse cx="40" cy="92" rx="28" ry="7" fill="#B5C9AD" opacity="0.6" />
          <ellipse cx="28" cy="24" rx="8.5" ry="25" transform="rotate(-8 28 24)" fill="#F3DEC8" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="28" cy="25" rx="4.2" ry="15" transform="rotate(-8 28 25)" fill="#F9C8D9" />
          <ellipse cx="50" cy="24" rx="8.5" ry="25" transform="rotate(10 50 24)" fill="#F3DEC8" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="50" cy="25" rx="4.2" ry="15" transform="rotate(10 50 25)" fill="#F9C8D9" />
          <circle cx="66" cy="80" r="8" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.8" />
          <path d="M18 72C18 54 26 45 40 45C54 45 62 54 62 72C62 88 54 94 40 94C26 94 18 88 18 72Z" fill="#F3DEC8" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="40" cy="46" rx="23" ry="19" fill="#F3DEC8" stroke="#4A352A" strokeWidth="2" />
          <ellipse cx="26" cy="50" rx="4.5" ry="2.8" fill="#F9C8D9" />
          <ellipse cx="54" cy="50" rx="4.5" ry="2.8" fill="#F9C8D9" />
          <g className="animate-blink" style={{ animationDelay: '0.4s' }}>
            <circle cx="32" cy="45" r="2.6" fill="#4A352A" />
            <circle cx="48" cy="45" r="2.6" fill="#4A352A" />
          </g>
          <path d="M37 50C38.5 52 41.5 52 43 50" stroke="#4A352A" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Little floating heart between the two friends */}
        <motion.g
          animate={{ y: [0, -6, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          transform="translate(248, 118)"
        >
          <path
            d="M12 18C12 18 4 12.5 4 7.5C4 5 6 3 8.5 3C10 3 11.3 3.8 12 4.8C12.7 3.8 14 3 15.5 3C18 3 20 5 20 7.5C20 12.5 12 18 12 18Z"
            fill="#F9C8D9"
            stroke="#4A352A"
            strokeWidth="1.6"
          />
        </motion.g>

        {/* Decorative foreground flowers */}
        <g className="animate-sway" style={{ transformOrigin: '86px 225px' }}>
          <path d="M86 225L82 194" stroke="#7B9971" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="82" cy="190" r="6" fill="#F9C8D9" stroke="#4A352A" strokeWidth="1.4" />
        </g>
        <g className="animate-sway-alt" style={{ transformOrigin: '132px 232px' }}>
          <path d="M132 232L130 206" stroke="#7B9971" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="130" cy="202" r="5" fill="#FDE68A" stroke="#4A352A" strokeWidth="1.4" />
        </g>
        <g className="animate-sway" style={{ transformOrigin: '410px 228px' }}>
          <path d="M410 228L414 198" stroke="#7B9971" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="414" cy="194" r="6" fill="#FFFDF9" stroke="#4A352A" strokeWidth="1.4" />
          <circle cx="414" cy="194" r="2.5" fill="#FDE68A" />
        </g>
        <g className="animate-sway-alt" style={{ transformOrigin: '448px 234px' }}>
          <path d="M448 234L451 208" stroke="#7B9971" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="451" cy="204" r="5.5" fill="#F9C8D9" stroke="#4A352A" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}
