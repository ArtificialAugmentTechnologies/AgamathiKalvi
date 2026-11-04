import {
  ArrowRight,
  BookmarkCheck,
  CalendarCheck,
  ClipboardList,
  ListOrdered,
  UserRound,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import type { TKey } from '@/config/navigation';
import { districtName } from '@/config/tamil-nadu';
import { useChoiceList } from '@/features/tools/choiceList';
import { upcoming, useMyBookings, useMyCounselling, useProfile, useResults } from './api';
import { formatDay, formatTime } from './format';

export function OverviewPanel() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? 'en';
  const choices = useChoiceList();
  const { data: results = [] } = useResults();
  const { data: bookings = [] } = useMyBookings();
  const { data: profile } = useProfile();
  const next = upcoming(bookings)[0];
  const profileIncomplete = profile && !(profile.profile?.classLevel && profile.profile?.district);

  return (
    <div className="space-y-5">
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat
          to="/dashboard/choices"
          icon={<ListOrdered />}
          value={choices.length}
          label={t('dashboard.overview.choices')}
        />
        <Stat
          to="/dashboard/results"
          icon={<BookmarkCheck />}
          value={results.length}
          label={t('dashboard.overview.results')}
        />
        <Stat
          to="/dashboard/bookings"
          icon={<CalendarCheck />}
          value={upcoming(bookings).length}
          label={t('dashboard.overview.sessions')}
        />
      </ul>

      <div className="rounded-3xl border bg-card p-6">
        <h2 className="font-sans text-lg font-semibold">{t('dashboard.overview.nextSession')}</h2>
        {next ? (
          <p className="mt-2 font-serif text-2xl">
            {formatDay(next.slot.startsAt, lang)} · {formatTime(next.slot.startsAt, lang)}{' '}
            <span className="font-sans text-base text-muted-foreground">
              · {t(`options.mode.${next.slot.mode}`)}
            </span>
          </p>
        ) : (
          <p className="mt-2 text-muted-foreground">{t('dashboard.overview.noSession')}</p>
        )}
        <Button asChild className="mt-4">
          <Link to="/dashboard/bookings">
            {t('dashboard.overview.book')} <ArrowRight />
          </Link>
        </Button>
      </div>

      <CounsellingCard />

      {profileIncomplete && (
        <div className="flex flex-col gap-4 rounded-3xl border border-primary/40 bg-clay-soft/30 p-6 sm:flex-row sm:items-center">
          <UserRound className="size-8 shrink-0 text-primary" aria-hidden />
          <div className="flex-1">
            <h2 className="font-sans text-lg font-semibold">
              {t('dashboard.overview.profileTitle')}
            </h2>
            <p className="text-sm text-muted-foreground">{t('dashboard.overview.profileBody')}</p>
          </div>
          <Button asChild variant="outline">
            <Link to="/dashboard/profile">{t('dashboard.overview.profileCta')}</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

/** The counselling details saved at registration (or the latest request), read back from the account. */
function CounsellingCard() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? 'en';
  const { data: requests = [], isPending } = useMyCounselling();
  const latest = requests[0];
  if (isPending) return null;

  const rows: [string, string | undefined][] = latest
    ? [
        [
          t('forms.labels.classLevel'),
          latest.classLevel ? t(`options.class.${latest.classLevel}` as TKey) : undefined,
        ],
        [
          t('forms.labels.district'),
          latest.district ? districtName(latest.district, lang) : undefined,
        ],
        [
          t('booking.interest'),
          latest.meta?.interest ? t(`options.interest.${latest.meta.interest}` as TKey) : undefined,
        ],
        [t('booking.cutoff'), latest.meta?.cutoff?.toString()],
        [t('booking.mode'), latest.meta?.mode ? t(`options.mode.${latest.meta.mode}`) : undefined],
        [
          t('booking.time'),
          latest.preferredTime ? t(`options.time.${latest.preferredTime}`) : undefined,
        ],
        [t('booking.message'), latest.message ?? undefined],
      ]
    : [];

  return (
    <div className="rounded-3xl border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-clay-soft text-primary">
            <ClipboardList className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="font-sans text-lg font-semibold">{t('dashboard.counselling.title')}</h2>
            {latest && (
              <p className="text-xs text-muted-foreground">
                {t('dashboard.counselling.sent', { date: formatDay(latest.createdAt, lang) })}
              </p>
            )}
          </div>
        </div>
        {latest && (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t(`dashboard.counselling.status.${latest.status}`)}
          </span>
        )}
      </div>
      {latest ? (
        <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          {rows
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label}>
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 font-medium break-words">{value}</dd>
              </div>
            ))}
        </dl>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">{t('dashboard.counselling.none')}</p>
      )}
    </div>
  );
}

function Stat({
  to,
  icon,
  value,
  label,
}: {
  to: string;
  icon: ReactNode;
  value: number;
  label: string;
}) {
  return (
    <li>
      <Link
        to={to}
        className="flex items-center gap-4 rounded-3xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/50 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span
          className="grid size-12 place-items-center rounded-2xl bg-clay-soft text-primary [&_svg]:size-6"
          aria-hidden
        >
          {icon}
        </span>
        <span>
          <span className="block font-serif text-3xl font-semibold tabular-nums">{value}</span>
          <span className="block text-sm text-muted-foreground">{label}</span>
        </span>
      </Link>
    </li>
  );
}
