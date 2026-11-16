import type { ReactNode } from 'react';
import AuthLayout from '@/layout/AuthLayout';

const PrivacyPolicy = () => null;

PrivacyPolicy.layout = (page: ReactNode) => (
  <AuthLayout
    title="Kebijakan Privasi"
    heading="Kebijakan Privasi"
    description="Konten akan segera hadir."
  >
    {page}
  </AuthLayout>
);

export default PrivacyPolicy;
