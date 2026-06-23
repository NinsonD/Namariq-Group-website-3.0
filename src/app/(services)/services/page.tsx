import ServiceFourMain from '@/pages/services/service-4/ServiceFourMain';
import { Metadata } from 'next';

type PageProps = {
  searchParams?: Promise<{
    page?: string | string[];
  }> | {
    page?: string | string[];
  };
};

export const metadata: Metadata = {
  title: 'Services - Al Namariq Group Building Materials Solutions',
  description:
    'Explore our comprehensive building material supply services, ceiling solutions, insulation systems, and construction material delivery across UAE.',
  keywords: 'services, building materials supply, ceiling solutions, insulation systems',
};

const ServicesPage = async ({ searchParams }: PageProps) => {
  const resolvedSearchParams = await Promise.resolve(searchParams);
  const rawPage = resolvedSearchParams?.page;
  const currentPage = Array.isArray(rawPage)
    ? Number.parseInt(rawPage[0] ?? '1', 10)
    : Number.parseInt(rawPage ?? '1', 10);

  return <ServiceFourMain currentPage={Number.isNaN(currentPage) ? 1 : currentPage} />;
};

export default ServicesPage;
