import ContactUsMain from '@/pages/contacts/contact-us/ContactUsMain';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Contact Al Namariq Group | UAE Offices & Support",
    description:
        "Get in touch with Al Namariq Group for building materials, interior décor, insulation, water pumps, IT solutions, and healthcare services. Visit our branches across Sharjah, Dubai, Ajman, Al Ain, and Abu Dhabi.",
    keywords:
        "contact al namariq group, uae building materials contact, sharjah office contact, dubai suppliers contact, insulation company uae contact, water pump suppliers uae",
};

const page = () => {
    return (
        <ContactUsMain />
    );
};

export default page;
