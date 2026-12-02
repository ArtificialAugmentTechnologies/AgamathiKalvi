import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

const INK = '#16043e';
const CLAY = '#863ad5';
const ACCENT = '#f8c105';
const BLUSH = '#d9c4f5';

/** Small four-point star; `delay` offsets the twinkle so they never pulse together. */
function Star({ x, y, r, delay }: { x: number; y: number; r: number; delay: number }) {
  return (
    <path
      d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`}
      fill={ACCENT}
      className="origin-center [transform-box:fill-box] motion-safe:animate-[twinkle_2.6s_ease-in-out_infinite]"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

/**
 * Hand-drawn student for the Student Portal pages: thinking pose, speech bubble with a greeting,
 * a wiggling question mark and twinkling stars. Sticker-style (white fill, dark outline) so it
 * reads on both the light and the dark theme.
 */
export function AuthCharacter({
  mode,
  className,
}: {
  mode: 'login' | 'signup';
  className?: string;
}) {
  const { t } = useTranslation();
  const greeting = t(`auth.bubble.${mode}`);
  // Long greetings (e.g. Tamil) get a smaller font so they stay inside the bubble.
  const fontSize = greeting.length > 9 ? 26 : 34;

  return (
    <svg
      viewBox="0 0 420 430"
      role="img"
      aria-label={greeting}
      className={cn('mx-auto w-full max-w-sm overflow-visible', className)}
    >
      <Star x={52} y={62} r={9} delay={0} />
      <Star x={330} y={58} r={6} delay={0.8} />
      <Star x={392} y={150} r={8} delay={1.4} />
      <Star x={40} y={230} r={6} delay={2} />
      <Star x={372} y={300} r={5} delay={0.4} />

      {/* Speech bubble: pops in, then sways gently. */}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.25 }}
        style={{ transformBox: 'fill-box', transformOrigin: '70% 100%' }}
      >
        <g className="origin-bottom [transform-box:fill-box] motion-safe:animate-[sway_5s_ease-in-out_infinite]">
          <path
            d="M74 92Q70 70 96 66L236 60Q262 58 266 84L270 140Q272 166 246 168L162 172L140 204L136 172L100 172Q74 172 72 146Z"
            fill={BLUSH}
            transform="translate(-8 8)"
          />
          <path
            d="M74 92Q70 70 96 66L236 60Q262 58 266 84L270 140Q272 166 246 168L162 172L140 204L136 172L100 172Q74 172 72 146Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <text
            x="171"
            y="117"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={fontSize}
            fontWeight="800"
            fill="#5c049c"
            fontFamily="inherit"
          >
            {greeting}
          </text>
        </g>
      </motion.g>

      {/* "Thinking" lines and the question mark. */}
      <g stroke={BLUSH} strokeWidth="6" strokeLinecap="round">
        <path d="M300 168l-6-22M318 176l14-16M326 196l20-6" />
      </g>
      <g
        transform="translate(10 0)"
        className="origin-bottom [transform-box:fill-box] motion-safe:animate-[wiggle_2.4s_ease-in-out_infinite]"
      >
        <path
          d="M352 222q2-30 30-30t28 26q0 18-22 28q-12 6-12 22"
          fill="none"
          stroke={ACCENT}
          strokeWidth="13"
          strokeLinecap="round"
          transform="translate(-4 4)"
        />
        <path
          d="M352 222q2-30 30-30t28 26q0 18-22 28q-12 6-12 22"
          fill="none"
          stroke={INK}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="376" cy="290" r="7" fill={INK} />
      </g>

      {/* The student: floats up and down. */}
      <g className="motion-safe:animate-[float_6s_ease-in-out_infinite]">
        <ellipse cx="262" cy="404" rx="128" ry="13" fill="#e0d9f0" stroke={INK} strokeWidth="5" />
        {/* Shirt */}
        <path
          d="M182 400C184 344 214 312 262 310C312 312 340 344 344 400Z"
          fill={CLAY}
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M326 352l10 40" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        {/* Head */}
        <circle cx="262" cy="240" r="80" fill="#fff" stroke={INK} strokeWidth="5" />
        <path d="M300 172A80 80 0 0 1 300 308A92 92 0 0 0 300 172Z" fill={BLUSH} />
        <circle cx="262" cy="240" r="80" fill="none" stroke={INK} strokeWidth="5" />
        {/* Face: eyes blink */}
        <g className="origin-center [transform-box:fill-box] motion-safe:animate-[blink_5s_ease-in-out_infinite]">
          <ellipse cx="236" cy="232" rx="6" ry="8" fill={INK} />
          <ellipse cx="282" cy="232" rx="6" ry="8" fill={INK} />
        </g>
        <path
          d="M240 262Q260 280 282 262"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Thinking hand at the chin */}
        <path
          d="M178 400C182 372 196 350 218 334L240 352C222 364 212 380 210 400Z"
          fill="#fff"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M214 340C206 324 214 308 232 306L250 308C258 296 268 292 270 300C272 306 266 314 258 318C256 334 244 346 228 348C222 348 218 346 214 340Z"
          fill="#fff"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
