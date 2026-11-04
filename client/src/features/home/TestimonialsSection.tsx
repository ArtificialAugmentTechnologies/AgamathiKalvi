import { useTranslation } from 'react-i18next';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ShortVideoCard } from '@/components/common/ShortVideoCard';
import { TESTIMONIAL_CLIPS } from '@/config/videos';

/** Student stories: the three video testimonials. */
export function TestimonialsSection() {
  const { t } = useTranslation();

  return (
    <section
      className="relative overflow-hidden bg-ink py-20 text-ink-foreground sm:py-28"
      aria-labelledby="testimonials-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[50rem] -translate-x-1/2 rounded-full bg-ink-accent/10 blur-3xl"
      />
      <div className="container-page relative">
        <SectionHeading
          id="testimonials-title"
          tone="ink"
          align="center"
          eyebrow={t('home.testimonials.eyebrow')}
          title={t('home.testimonials.clipsTitle')}
          subtitle={t('home.testimonials.subtitle')}
        />
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
          {TESTIMONIAL_CLIPS.map((video, i) => (
            <Reveal as="li" key={video.id} delay={0.08 * i} className="mx-auto w-full max-w-xs">
              <ShortVideoCard
                video={video}
                title={t('home.testimonials.clipTitle', { n: i + 1 })}
                playLabel={t('common.playVideo')}
                className="border-ink-border"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
