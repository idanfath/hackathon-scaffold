import type { ReactNode } from 'react';
import AuthLayout from '@/layout/AuthLayout';

const TermsOfService = () => null;

TermsOfService.layout = (page: ReactNode) => (
  <AuthLayout
    title="Syarat & Ketentuan"
    heading="Syarat & Ketentuan"
    description="Konten akan segera hadir."
  >
    {page}
  </AuthLayout>
);

export default TermsOfService;
