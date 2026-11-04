import { Check } from 'lucide-react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { TKey } from '@/config/navigation';
import { cn } from '@/lib/utils';

/** Numbered progress for the three-step counselling form (booking dialog and registration). */
export function Stepper({ step, steps }: { step: number; steps: TKey[] }) {
  const { t } = useTranslation();
  return (
    <ol
      className="mt-5 flex items-center gap-2"
      aria-label={t('booking.stepOf', { current: step + 1, total: steps.length })}
    >
      {steps.map((key, i) => (
        <li
          key={key}
          className="flex flex-1 items-center gap-2"
          aria-current={i === step ? 'step' : undefined}
        >
          <span
            className={cn(
              'grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors',
              i < step && 'bg-success text-white',
              i === step && 'bg-primary text-primary-foreground',
              i > step && 'bg-muted text-muted-foreground',
            )}
          >
            {i < step ? <Check className="size-4" aria-hidden /> : i + 1}
          </span>
          <span
            className={cn(
              'hidden text-xs font-medium sm:inline',
              i !== step && 'text-muted-foreground',
            )}
          >
            {t(key)}
          </span>
          {i < steps.length - 1 && <span className="h-px flex-1 bg-border" aria-hidden />}
        </li>
      ))}
    </ol>
  );
}

export function ChoiceChip({
  name,
  value,
  checked,
  label,
  register,
}: {
  name: string;
  value: string;
  checked: boolean;
  label: string;
  register: UseFormRegisterReturn;
}) {
  return (
    <label
      className={cn(
        'cursor-pointer rounded-full border px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50',
        checked ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary/50',
      )}
    >
      <input type="radio" value={value} className="sr-only" {...register} name={name} />
      {label}
    </label>
  );
}
