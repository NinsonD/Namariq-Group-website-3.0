import AboutUsLightMain from '@/pages/about/about-us/AboutUsLightMain';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "About Al Namariq Group | UAE Multi-Division Company",
    description:
        "Learn about Al Namariq Group, a trusted UAE company with expertise in construction materials, interior solutions, insulation systems, pumps, IT services, and healthcare. Built on quality, trust, and innovation.",
    keywords: "about al namariq, uae construction company, interior solutions uae, insulation company uae, water pump suppliers uae",
};

const page = () => {
    return (
        <AboutUsLightMain />
    );
};

export default page;
