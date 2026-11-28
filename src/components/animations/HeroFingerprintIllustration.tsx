import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layers, ShieldCheck, Terminal } from 'lucide-react';


const RIDGES: { d: string; width: number; delay: number; duration: number }[] = [
  // Top arches (outer -> inner)
  { d: 'M45 64C53 35 79 15 105 15C129 15 146 22 158 30', width: 10, delay: 0.0, duration: 0.9 },
  { d: 'M35 94C45 72 73 41 108 41C143 41 169 61 182 86', width: 12, delay: 0.1, duration: 1.1 },
  {
    d: 'M32 125C39 110 68 66 105 65C137 64 152 84 163 94C175 104 188 109 188 120',
    width: 12,
    delay: 0.2,
    duration: 1.2,
  },
  // Lower-left curls
  { d: 'M37 164C39 151 53 139 64 136', width: 10, delay: 0.35, duration: 0.6 },
  { d: 'M48 194C50 174 68 157 87 154', width: 11, delay: 0.4, duration: 0.7 },
  // Lower-right waves
  {
    d: 'M70 210C71 194 85 174 108 168C129 164 143 161 150 148',
    width: 12,
    delay: 0.45,
    duration: 1.0,
  },
  {
    d: 'M96 218C100 206 114 197 132 196C158 193 176 177 175 154C174 142 172 135 170 129',
    width: 12,
    delay: 0.55,
    duration: 1.2,
  },
];

export function HeroFingerprintIllustration() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-lg py-4">
      {/* Animated purple glow behind visual */}
      <motion.div
        animate={reduceMotion ? undefined : { opacity: [0.45, 0.8, 0.45], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#6D28D9]/40 via-[#A21CAF]/25 to-[#C084FC]/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Main Studio Console / Fingerprint Card */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-8">
        {/* Top terminal bar */}
        <div className="mb-6 flex items-center justify-between border-b border-[#27232F] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#6D28D9]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#C4B5FD]" />
          </div>
          <Terminal className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
        </div>

        {/* Center fingerprint + code symbol */}
        <div className="relative flex flex-col items-center justify-center py-4">
          <svg
            viewBox="0 0 220 235"
            className="h-56 w-auto sm:h-64"
            fill="none"
            role="img"
            aria-label="Thumbcode logo: a glowing purple fingerprint with a code symbol in the center"
          >
            <defs>
              {/* Light lavender (top-left) -> violet -> deep indigo (bottom-right), like the logo */}
              <linearGradient id="hero-fp-grad" x1="30" y1="12" x2="190" y2="222" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E9B8FF" />
                <stop offset="30%" stopColor="#C04DF7" />
                <stop offset="55%" stopColor="#A02CF0" />
                <stop offset="100%" stopColor="#6420D8" />
              </linearGradient>

              {/* Magenta hot-spot that sits on the lower ridges */}
              <linearGradient id="hero-fp-hot" x1="40" y1="200" x2="170" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
                <stop offset="50%" stopColor="#E040FB" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="hero-code-grad" x1="96" y1="90" x2="116" y2="146" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#D8B4FE" />
              </linearGradient>

              <filter id="hero-fp-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="hero-code-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Fingerprint ridges */}
            <g filter="url(#hero-fp-glow)">
              {RIDGES.map((r) => (
                <motion.path
                  key={r.d}
                  d={r.d}
                  stroke="url(#hero-fp-grad)"
                  strokeWidth={r.width}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: r.duration, delay: r.delay, ease: 'easeOut' }}
                />
              ))}
            </g>

            {/* Magenta shimmer drifting across the lower ridges */}
            <motion.g
              style={{ mixBlendMode: 'screen' }}
              animate={reduceMotion ? undefined : { opacity: [0.35, 0.9, 0.35] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            >
              <path
                d="M70 210C71 194 85 174 108 168C129 164 143 161 150 148"
                stroke="url(#hero-fp-hot)"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M96 218C100 206 114 197 132 196C158 193 176 177 175 154"
                stroke="url(#hero-fp-hot)"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Code symbol </> */}
            <g filter="url(#hero-code-glow)">
              <motion.path
                d="M96 99L75 115L95 132"
                stroke="url(#hero-code-grad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              />
              <motion.path
                d="M133 99L155 115L133 133"
                stroke="url(#hero-code-grad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              />
              <motion.path
                d="M125 90L105 146"
                stroke="url(#hero-code-grad)"
                strokeWidth="7"
                strokeLinecap="round"
                initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              />
            </g>
          </svg>

          {/* Code-inspired status bar */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
            <span className="rounded-lg border border-[#27232F] bg-[#09090B]/90 px-3 py-1.5 text-[#C4B5FD]">
              &lt;Web /&gt;
            </span>
            <span className="rounded-lg border border-[#27232F] bg-[#09090B]/90 px-3 py-1.5 text-[#F5F5F5]">
              &lt;Systems /&gt;
            </span>
            <span className="rounded-lg border border-[#27232F] bg-[#09090B]/90 px-3 py-1.5 text-[#A855F7]">
              &lt;Mobile /&gt;
            </span>
          </div>
        </div>

        {/* Bottom feature pills */}
        <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-[#27232F] pt-4 text-xs text-[#A1A1AA]">
          <div className="flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>Clean Code</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
            <span>Custom UI</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden="true" />
            <span>Reliable</span>
          </div>
        </div>
      </div>
    </div>
  );
}
