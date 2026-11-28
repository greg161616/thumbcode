import { motion } from 'framer-motion';
import { Code2, Layers, ShieldCheck, Terminal } from 'lucide-react';

export function HeroFingerprintIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg py-4">
      {/* Subtle animated purple glow behind visual */}
      <motion.div
        animate={{ opacity: [0.45, 0.72, 0.45], scale: [0.96, 1.03, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#6D28D9]/35 via-[#8B5CF6]/25 to-[#A855F7]/20 blur-3xl"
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
          <span className="font-mono text-xs text-[#A1A1AA]">thumbcode.studio — build.ts</span>
          <Terminal className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
        </div>

        {/* Center animated fingerprint + code symbol */}
        <div className="relative flex flex-col items-center justify-center py-6">
          <svg
            viewBox="0 0 220 220"
            className="h-52 w-52 sm:h-60 sm:w-60"
            fill="none"
            aria-label="Animated Thumbcode fingerprint and coding symbol"
          >
            <defs>
              <linearGradient id="hero-fp-grad" x1="30" y1="20" x2="190" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#C4B5FD" />
                <stop offset="50%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#6D28D9" />
              </linearGradient>
            </defs>

            <motion.circle
              cx="110"
              cy="110"
              r="96"
              stroke="#27232F"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '110px', originY: '110px' }}
            />

            {/* Fingerprint ridges */}
            <motion.path
              d="M58 134C52 118 52 100 58 84C67 57 93 41 121 44C144 47 162 63 168 85"
              stroke="url(#hero-fp-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <motion.path
              d="M74 156C66 141 64 123 68 106C73 80 95 64 120 66C141 68 156 84 158 106C159 121 155 136 147 149"
              stroke="url(#hero-fp-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, delay: 0.15, ease: 'easeOut' }}
            />
            <motion.path
              d="M95 171C87 158 84 142 86 125"
              stroke="url(#hero-fp-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            />
            <motion.path
              d="M126 171C136 158 142 141 142 121"
              stroke="url(#hero-fp-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
            />

            {/* Code symbol </> */}
            <motion.path
              d="M98 99L85 112L98 125"
              stroke="#F5F5F5"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0, x: 4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />
            <motion.path
              d="M122 99L135 112L122 125"
              stroke="#F5F5F5"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />
            <motion.path
              d="M114 95L106 129"
              stroke="#C4B5FD"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
            />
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
