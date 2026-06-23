import ServiceFourMain from '@/pages/services/service-4/ServiceFourMain';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Divisions | Al Namariq Group UAE Solutions',
  description:
    'Explore Al Namariq Group services including building materials supply, interior décor, insulation solutions, water pump systems, IT services, and healthcare solutions across the UAE.',
  keywords: 'construction services uae, building materials supply, insulation services uae, pump solutions uae, erp solutions uae, healthcare services uae',
};

type ServicePageProps = {
  searchParams?: Promise<{
    page?: string | string[];
  }> | {
    page?: string | string[];
  };
};

const page = async ({ searchParams }: ServicePageProps) => {
  const resolvedSearchParams = await Promise.resolve(searchParams);
  const rawPage = Array.isArray(resolvedSearchParams?.page) ? resolvedSearchParams?.page[0] : resolvedSearchParams?.page;
  const pageNumber = Number(rawPage ?? 1);
  const currentPage = Number.isFinite(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  return <ServiceFourMain currentPage={currentPage} />;
};

export default page;
