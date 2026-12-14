/**
 * Quiet editorial backdrop for dark bands: royal black with a faint
 * diamond lattice (after adire and beaded-crown geometry) and a gold hairline.
 * Static — no looping animation — to keep pages calm and cheap to render.
 */
interface Props {
  gradientClass?: string;
  children?: React.ReactNode;
}

export default function AnimatedHeroBg({ children }: Props) {
  return (
    <div className="grain absolute inset-0 overflow-hidden bg-royal" aria-hidden>
      <svg className="absolute inset-0 h-full w-full opacity-[0.07]" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="heritage-lattice" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="44" height="44" fill="none" stroke="hsl(41 64% 60%)" strokeWidth="0.6" />
          </pattern>
          <radialGradient id="heritage-fade" cx="80%" cy="20%" r="80%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="heritage-mask">
            <rect width="100%" height="100%" fill="url(#heritage-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#heritage-lattice)" mask="url(#heritage-mask)" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.5)] to-transparent" />
      {children}
    </div>
  );
}
