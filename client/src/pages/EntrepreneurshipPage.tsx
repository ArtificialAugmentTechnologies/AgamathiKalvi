import { useTranslation } from 'react-i18next';
import { CallToAction } from '@/components/common/CallToAction';
import { EntrepreneurSupport } from '@/features/careers/EntrepreneurSupport';
import { usePageMeta } from '@/hooks/usePageMeta';

/** "Our Entrepreneurship Support" (How It Works menu): from student to entrepreneur. */
export default function EntrepreneurshipPage() {
  const { t } = useTranslation();
  usePageMeta(t('nav.howItems.entrepreneurship.title'));

  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="bg-aurora absolute inset-0" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-50" />
        <div className="container-page relative py-14 sm:py-20">
          <EntrepreneurSupport className="" />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
