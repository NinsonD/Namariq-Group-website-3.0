import { redirect } from 'next/navigation';

type PageProps = {
  params: {
    slug: string;
  };
};

const ServiceDetailsAliasPage = ({ params }: PageProps) => {
  redirect(`/service-details-light?slug=${encodeURIComponent(params.slug)}`);
};

export default ServiceDetailsAliasPage;
