import { BookmarkCheck, CalendarCheck, ListOrdered } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { AuthCharacter } from './AuthCharacter';

/** Two-column frame for login and sign-up: the form on the left, perks and art on the right. */
export function AuthLayout({
  mode,
  title,
  lead,
  children,
}: {
  mode: 'login' | 'signup';
  title: string;
  lead: string;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  // Switching tabs keeps ?next= and the free-guidance details.
  const [params] = useSearchParams();
  const { state } = useLocation();
  const search = params.get('next') ? `?next=${encodeURIComponent(params.get('next')!)}` : '';
  const tabs = [
    { mode: 'login', to: `/login${search}`, label: t('auth.tabs.login') },
    { mode: 'signup', to: `/signup${search}`, label: t('auth.tabs.signup') },
  ] as const;
  const perks = [
    { icon: BookmarkCheck, label: t('auth.perks.save') },
    { icon: ListOrdered, label: t('auth.perks.list') },
    { icon: CalendarCheck, label: t('auth.perks.book') },
  ];

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-aurora absolute inset-0" />
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div className="container-page relative grid min-h-[calc(100svh-4.5rem)] grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-md rounded-3xl border bg-card/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <nav
            aria-label={t('auth.tabs.label')}
            className="mb-6 grid grid-cols-2 gap-1 rounded-2xl border bg-background/60 p-1"
          >
            {tabs.map((tab) => (
              <Link
                key={tab.mode}
                to={tab.to}
                state={state}
                replace
                aria-current={tab.mode === mode ? 'page' : undefined}
                className={cn(
                  'rounded-xl px-3 py-2 text-center text-sm font-semibold transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
                  tab.mode === mode
                    ? 'bg-primary text-primary-foreground shadow'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
          <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">{lead}</p>
          <div className="mt-7">{children}</div>
        </div>
        <div className="hidden lg:block">
          <AuthCharacter mode={mode} />
          <ul className="mx-auto mt-6 max-w-sm space-y-3">
            {perks.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-2xl border bg-card/60 p-4 backdrop-blur"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-clay-soft text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
