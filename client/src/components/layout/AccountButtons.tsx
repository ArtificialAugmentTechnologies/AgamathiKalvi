import { LayoutDashboard, LogIn, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useLogout, useMe } from '@/features/auth/api';
import { useBookCounselling } from '@/features/booking/useBookCounselling';
import { cn } from '@/lib/utils';

/** Mobile menu: long (e.g. Tamil) labels wrap inside the button instead of overflowing it. */
const WRAP = 'h-auto min-h-11 py-2 text-center whitespace-normal';

/** The CTA labels carry a "\n": two short lines keep the buttons narrow in the navbar. */
const TWO_LINE =
  'h-11 rounded-2xl px-3 py-1 text-center text-[11px] leading-tight whitespace-pre-line';

/** Navbar (desktop): "Get Free Career Guidance", shown to signed-out visitors right after the links. */
export function FreeGuidanceButton() {
  const { t } = useTranslation();
  const { data: user, isPending } = useMe();
  const book = useBookCounselling();
  if (isPending || user) return null;

  return (
    // data-collapse: dropped (after Student Login) when the navbar can't fit on one line.
    <Button
      size="sm"
      onClick={() => book({ thenLogin: true })}
      data-collapse="3"
      className={cn(TWO_LINE, 'hidden md:inline-flex data-collapsed:hidden!')}
    >
      {t('nav.freeGuidance')}
    </Button>
  );
}

/** Navbar (desktop): Student Login when signed out; avatar + name linking to the dashboard when signed in. */
export function AccountButtons() {
  const { t } = useTranslation();
  const { data: user, isPending } = useMe();

  if (isPending) return <span className="hidden h-9 w-24 lg:inline-block" aria-hidden />;

  if (user) {
    return (
      <Link
        to="/dashboard"
        className="hidden h-10 items-center gap-2 rounded-full border bg-card/60 py-1 pr-4 pl-1 text-sm font-semibold transition hover:border-primary/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none lg:inline-flex"
        title={t('account.dashboard')}
      >
        <span
          className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-2 text-primary-foreground"
          aria-hidden
        >
          {user.name.charAt(0).toUpperCase()}
        </span>
        <span className="max-w-28 truncate">{user.name.split(' ')[0]}</span>
      </Link>
    );
  }

  return (
    // data-collapse: the first thing the navbar drops when it can't fit on one line.
    <Button
      variant="ghost"
      size="sm"
      asChild
      data-collapse="2.5"
      className={cn(TWO_LINE, 'hidden gap-1.5 px-2 md:inline-flex data-collapsed:hidden!')}
    >
      <Link to="/login">
        <LogIn aria-hidden />
        {t('nav.studentLogin')}
      </Link>
    </Button>
  );
}

/** Mobile menu: Student Login and Sign up when signed out (Free Career Guidance sits below it); dashboard and logout when signed in. */
export function MobileAccountButtons({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useTranslation();
  const { data: user } = useMe();
  const logout = useLogout();
  const navigate = useNavigate();

  if (user) {
    return (
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" asChild>
          <Link to="/dashboard" onClick={onNavigate}>
            <LayoutDashboard /> {t('account.dashboard')}
          </Link>
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            logout.mutate(undefined, {
              onSuccess: () => {
                onNavigate();
                toast(t('auth.loggedOut'));
                navigate('/');
              },
            })
          }
        >
          <LogOut /> {t('account.logout')}
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <Button variant="outline" asChild className={WRAP}>
        <Link to="/login" onClick={onNavigate}>
          <LogIn /> {t('nav.studentLogin').replace('\n', ' ')}
        </Link>
      </Button>
      <Button variant="secondary" asChild className={WRAP}>
        <Link to="/signup" onClick={onNavigate}>
          {t('nav.signup')}
        </Link>
      </Button>
    </div>
  );
}
