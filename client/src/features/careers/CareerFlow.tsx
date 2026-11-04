import { motion } from 'framer-motion';
import {
  BookOpenCheck,
  Briefcase,
  Calculator,
  Cpu,
  FlaskConical,
  GraduationCap,
  Palette,
  Scale,
  School,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { TKey } from '@/config/navigation';
import { cn } from '@/lib/utils';

type Node = { icon: LucideIcon; label: string; tone: string };

// One colour per stream row, readable in both themes.
const TONE = {
  start: 'bg-primary/15 text-primary',
  science: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
  commerce: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  arts: 'bg-violet-500/15 text-violet-600 dark:text-violet-300',
} as const;

const STAGES: TKey[] = [
  'careersHub.flow.start',
  'careersHub.flow.stream',
  'careersHub.flow.degree',
  'careersHub.flow.career',
];

// Connector paths in a 400 × 300 box: columns centred at x = 50/150/250/350, rows at y = 50/150/250.
const ROWS = [50, 150, 250];
const PATHS = ROWS.flatMap((y) => [
  `M50 150 C100 150 100 ${y} 150 ${y}`,
  `M150 ${y} H250`,
  `M250 ${y} H350`,
]);

/** Header illustration for Explore Careers: Class 10 → +2 stream → degree → career. */
export function CareerFlow({ className }: { className?: string }) {
  const { t } = useTranslation();
  const k = (key: string) => t(`careersHub.flow.${key}` as TKey);

  // columns[c][r]: the node in column c, row r (column 0 has only the middle row).
  const columns: (Node | null)[][] = [
    [null, { icon: School, label: k('class10'), tone: TONE.start }, null],
    [
      { icon: FlaskConical, label: k('science'), tone: TONE.science },
      { icon: TrendingUp, label: k('commerce'), tone: TONE.commerce },
      { icon: Palette, label: k('arts'), tone: TONE.arts },
    ],
    [
      { icon: GraduationCap, label: 'B.E. / MBBS', tone: TONE.science },
      { icon: BookOpenCheck, label: 'B.Com / CA', tone: TONE.commerce },
      { icon: Scale, label: 'B.A. / LLB', tone: TONE.arts },
    ],
    [
      { icon: Cpu, label: k('engineerDoctor'), tone: TONE.science },
      { icon: Calculator, label: k('accountant'), tone: TONE.commerce },
      { icon: Briefcase, label: k('lawyerDesigner'), tone: TONE.arts },
    ],
  ];

  return (
    <figure className={cn('w-full', className)} aria-label={k('label')}>
      <div className="grid grid-cols-4 gap-2 pb-3 text-center">
        {STAGES.map((stage, i) => (
          <p
            key={stage}
            className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
          >
            <span className="text-primary">0{i + 1}</span> · {t(stage)}
          </p>
        ))}
      </div>

      <div className="relative h-[19rem] rounded-3xl border bg-card/40 p-2 backdrop-blur">
        {/* Connectors sit behind the nodes; the dashed line drifts left → right. */}
        <svg
          aria-hidden
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]"
        >
          <defs>
            <linearGradient id="flow-line" x1="0" x2="1">
              <stop offset="0" stopColor="var(--primary)" stopOpacity="0.9" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          {PATHS.map((d) => (
            <g key={d}>
              <path
                d={d}
                fill="none"
                stroke="var(--border)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={d}
                fill="none"
                stroke="url(#flow-line)"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="motion-safe:animate-[dash-flow_1.6s_linear_infinite]"
              />
            </g>
          ))}
        </svg>

        <div className="relative grid h-full grid-cols-4 grid-rows-3 gap-2">
          {columns.flatMap((col, c) =>
            col.map((node, r) =>
              node ? (
                <motion.div
                  key={`${c}-${r}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + c * 0.18 + r * 0.05 }}
                  style={{ gridColumn: c + 1, gridRow: r + 1 }}
                  className="flex flex-col items-center justify-center gap-1.5 self-center rounded-2xl border bg-card px-1.5 py-2.5 text-center shadow-lg shadow-black/10"
                >
                  <span className={cn('grid size-8 place-items-center rounded-xl', node.tone)}>
                    <node.icon className="size-4" aria-hidden />
                  </span>
                  <span className="text-[11px] leading-tight font-semibold sm:text-xs">
                    {node.label}
                  </span>
                </motion.div>
              ) : null,
            ),
          )}
        </div>
      </div>
    </figure>
  );
}
