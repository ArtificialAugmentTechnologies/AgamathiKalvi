import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, Phone, UserPlus, Video } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/i18n';
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Field, fieldAria, Input, Select, Textarea } from '@/components/ui/form-controls';
import type { TKey } from '@/config/navigation';
import {
  CLASS_OPTIONS,
  DISTRICT_OPTIONS,
  districtName,
  INTEREST_OPTIONS,
} from '@/config/tamil-nadu';
import { useMe, useSignup } from '@/features/auth/api';
import { AuthLayout } from '@/features/auth/AuthLayout';
import type { AuthLocationState } from '@/features/auth/handoff';
import { PasswordInput } from '@/features/auth/PasswordInput';
import { safeNext } from '@/features/auth/safeNext';
import { ChoiceChip, Stepper } from '@/features/booking/formParts';
import {
  classField,
  districtField,
  interestField,
  mobileField,
  nameField,
} from '@/features/leads/leads';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ApiError } from '@/lib/api';
import { cn } from '@/lib/utils';

const schema = z
  .object({
    name: nameField,
    phone: mobileField,
    email: z.string().trim().email('forms.errors.email'),
    classLevel: classField,
    district: districtField,
    password: z
      .string()
      .min(8, 'auth.errors.password')
      .max(72, 'auth.errors.password')
      .refine((v) => /[A-Za-z]/.test(v) && /\d/.test(v), 'auth.errors.password'),
    confirmPassword: z.string(),
    interest: interestField,
    cutoff: z
      .string()
      .trim()
      .refine((v) => v === '' || (Number(v) >= 0 && Number(v) <= 200), 'forms.errors.cutoff'),
    message: z.string().trim().max(1000).optional(),
    mode: z.enum(['phone', 'video', 'office']),
    preferredTime: z.enum(['morning', 'afternoon', 'evening']),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'auth.errors.mismatch',
  });
type FormValues = z.infer<typeof schema>;

// Step 1 adds the password to the booking form's "About you"; steps 2 and 3 are the same as booking.
const STEPS: { key: TKey; fields: FieldPath<FormValues>[] }[] = [
  {
    key: 'booking.steps.about',
    fields: ['name', 'phone', 'email', 'classLevel', 'district', 'password', 'confirmPassword'],
  },
  { key: 'booking.steps.goals', fields: ['interest', 'cutoff', 'message'] },
  { key: 'booking.steps.slot', fields: ['mode', 'preferredTime'] },
];

const MODES = [
  { value: 'phone', icon: Phone },
  { value: 'video', icon: Video },
  { value: 'office', icon: MapPin },
] as const;
const TIMES = ['morning', 'afternoon', 'evening'] as const;

/** First-time Student Portal registration: account details + the three-step counselling form. */
export default function SignupPage() {
  const { t } = useTranslation();
  const lang = useLanguage();
  usePageMeta(t('pages.signup'));
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const navigate = useNavigate();
  const guidance = (useLocation().state as AuthLocationState)?.guidance;
  const { data: user } = useMe();
  const signup = useSignup();
  const [step, setStep] = useState(0);

  const { register, handleSubmit, trigger, watch, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    // Arriving from "Get Free Career Guidance": everything except the password is already known.
    defaultValues: {
      name: guidance?.name ?? '',
      phone: guidance?.phone ?? '',
      email: guidance?.email ?? '',
      classLevel: guidance?.classLevel as FormValues['classLevel'],
      district: guidance?.district as FormValues['district'],
      interest: guidance?.interest as FormValues['interest'],
      cutoff: guidance?.cutoff ?? '',
      message: guidance?.message ?? '',
      mode: guidance?.mode ?? 'phone',
      preferredTime: guidance?.preferredTime ?? 'evening',
      password: '',
      confirmPassword: '',
    },
  });
  const err = (k: keyof FormValues) => {
    const m = formState.errors[k]?.message;
    return m ? t(m as TKey) : undefined;
  };

  // A duplicate email belongs to step 1 — send the student back there to see the message.
  useEffect(() => {
    if (signup.error instanceof ApiError && signup.error.status === 409) setStep(0);
  }, [signup.error]);

  if (user && !signup.isSuccess) return <Navigate to={next} replace />;

  const goNext = async () => {
    if (await trigger(STEPS[step]!.fields)) setStep((s) => s + 1);
  };

  const onSubmit = handleSubmit(async (v) => {
    try {
      const { user: u } = await signup.mutateAsync({
        name: v.name,
        email: v.email,
        password: v.password,
        phone: v.phone,
        classLevel: v.classLevel,
        district: v.district,
        interest: v.interest,
        cutoff: v.cutoff === '' ? undefined : Number(v.cutoff),
        message: v.message || undefined,
        mode: v.mode,
        preferredTime: v.preferredTime,
        leadId: guidance?.leadId,
      });
      toast.success(t('auth.welcome', { name: u.name.split(' ')[0] }));
      navigate(next, { replace: true });
    } catch {
      // Message shown below the form.
    }
  });

  const apiError =
    signup.error instanceof ApiError
      ? signup.error.status === 409
        ? t('auth.errors.exists')
        : signup.error.status === 429
          ? t('forms.errors.rateLimited')
          : signup.error.status === 400
            ? t('auth.errors.invalidForm')
            : t('forms.errors.generic')
      : signup.error
        ? t('forms.errors.generic')
        : null;

  return (
    <AuthLayout mode="signup" title={t('auth.signupTitle')} lead={t('auth.signupLead')}>
      {guidance && (
        <p className="mb-5 rounded-xl border border-primary/30 bg-clay-soft/40 p-3 text-sm">
          {t('auth.guidancePrefilled')}
        </p>
      )}
      <form onSubmit={onSubmit} noValidate>
        <Stepper step={step} steps={STEPS.map((s) => s.key)} />

        <div className="mt-6 space-y-4">
          {step === 0 && (
            <>
              <Field id="su-name" label={t('forms.labels.studentName')} error={err('name')}>
                <Input
                  {...fieldAria('su-name', err('name'))}
                  autoComplete="name"
                  placeholder={t('forms.placeholders.name')}
                  {...register('name')}
                />
              </Field>
              <Field id="su-phone" label={t('forms.labels.mobile')} error={err('phone')}>
                <Input
                  {...fieldAria('su-phone', err('phone'))}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={t('forms.placeholders.mobile')}
                  {...register('phone')}
                />
              </Field>
              <Field id="su-email" label={t('auth.email')} error={err('email')}>
                <Input
                  {...fieldAria('su-email', err('email'))}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={t('forms.placeholders.email')}
                  {...register('email')}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="su-class" label={t('forms.labels.classLevel')} error={err('classLevel')}>
                  <Select
                    {...fieldAria('su-class', err('classLevel'))}
                    defaultValue=""
                    {...register('classLevel')}
                  >
                    <option value="" disabled>
                      {t('forms.labels.select')}
                    </option>
                    {CLASS_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {t(`options.class.${c}`)}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field id="su-district" label={t('forms.labels.district')} error={err('district')}>
                  <Select
                    {...fieldAria('su-district', err('district'))}
                    defaultValue=""
                    {...register('district')}
                  >
                    <option value="" disabled>
                      {t('forms.labels.select')}
                    </option>
                    {DISTRICT_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {districtName(d, lang)}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <Field
                id="su-pass"
                label={t('auth.password')}
                hint={t('auth.passwordHint')}
                error={err('password')}
              >
                <PasswordInput
                  {...fieldAria('su-pass', err('password'), t('auth.passwordHint'))}
                  autoComplete="new-password"
                  {...register('password')}
                />
              </Field>
              <Field id="su-pass2" label={t('auth.confirmPassword')} error={err('confirmPassword')}>
                <PasswordInput
                  {...fieldAria('su-pass2', err('confirmPassword'))}
                  autoComplete="new-password"
                  {...register('confirmPassword')}
                />
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">{t('booking.interest')}</legend>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((i) => (
                    <ChoiceChip
                      key={i}
                      name="interest"
                      value={i}
                      checked={watch('interest') === i}
                      register={register('interest')}
                      label={t(`options.interest.${i}`)}
                    />
                  ))}
                </div>
                {err('interest') && (
                  <p role="alert" className="mt-2 text-xs font-medium text-destructive">
                    {err('interest')}
                  </p>
                )}
              </fieldset>
              <Field
                id="su-cutoff"
                label={t('booking.cutoff')}
                hint={t('booking.cutoffHint')}
                error={err('cutoff')}
              >
                <Input
                  {...fieldAria('su-cutoff', err('cutoff'), t('booking.cutoffHint'))}
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min={0}
                  max={200}
                  {...register('cutoff')}
                />
              </Field>
              <Field id="su-msg" label={t('booking.message')}>
                <Textarea id="su-msg" rows={3} {...register('message')} />
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">{t('booking.mode')}</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {MODES.map(({ value, icon: Icon }) => (
                    <label
                      key={value}
                      className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50 sm:flex-col sm:text-center',
                        watch('mode') === value
                          ? 'border-primary bg-primary/10 text-foreground'
                          : 'hover:border-primary/50',
                      )}
                    >
                      <input type="radio" value={value} className="sr-only" {...register('mode')} />
                      <Icon className="size-5 text-primary" aria-hidden />
                      {t(`options.mode.${value}`)}
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">{t('booking.time')}</legend>
                <div className="flex flex-wrap gap-2">
                  {TIMES.map((tm) => (
                    <ChoiceChip
                      key={tm}
                      name="preferredTime"
                      value={tm}
                      checked={watch('preferredTime') === tm}
                      register={register('preferredTime')}
                      label={t(`options.time.${tm}`)}
                    />
                  ))}
                </div>
              </fieldset>
              <p className="text-xs text-muted-foreground">{t('forms.privacy')}</p>
            </>
          )}
        </div>

        {apiError && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm text-destructive"
          >
            {apiError}
          </p>
        )}

        <div className="mt-7 flex gap-2">
          {step > 0 && (
            <Button type="button" variant="outline" size="lg" onClick={() => setStep((s) => s - 1)}>
              {t('booking.back')}
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button type="button" size="lg" className="flex-1" onClick={goNext}>
              {t('booking.next')}
            </Button>
          ) : (
            <Button type="submit" size="lg" className="flex-1" disabled={signup.isPending}>
              <UserPlus /> {signup.isPending ? t('auth.working') : t('auth.signup')}
            </Button>
          )}
        </div>
      </form>
    </AuthLayout>
  );
}
