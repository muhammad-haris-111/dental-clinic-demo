import type { Metadata } from 'next';
import { ContactFormClient } from '@/components/contact/ContactFormClient';
import { SubpageBanner } from '@/components/common/SubpageBanner';

export const metadata: Metadata = {
  title: 'Book Consultation | Dental Surgeons — Dr. Aamir Rafiq',
  description:
    'Schedule a cosmetic, restorative, or surgical dental consultation with Dr. Aamir Rafiq at Dental Surgeons.',
};

export default function ContactPage() {
  return (
    <>
      <ContactFormClient />
      <SubpageBanner
        heading="Have a Dental Concern? Let’s Talk."
        subtext="Whether planning a smile makeover or seeking urgent pain relief, our clinical desk is ready to assist."
      />
    </>
  );
}
