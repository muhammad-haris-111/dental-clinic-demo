import type { Metadata } from 'next';
import { PatientGuideClient } from '@/components/guide/PatientGuideClient';
import { SubpageBanner } from '@/components/common/SubpageBanner';

export const metadata: Metadata = {
  title: 'Patient Guide | Dental Surgeons — Dr. Aamir Rafiq',
  description:
    'Visit steps, appointment preparation, smile makeover gallery, FAQs, and clinic hours at Dental Surgeons.',
};

export default function PatientGuidePage() {
  return (
    <>
      <PatientGuideClient />
      <SubpageBanner />
    </>
  );
}
