import LegalMain from "@/components/legal/LegalMain";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms and Conditions - Al Namariq Group",
};

const termsSections = [
    {
        title: "Acceptance of Terms",
        body: [
            "By accessing this website, contacting Al Namariq Group, or using information provided through our digital channels, you agree to these Terms and Conditions.",
            "If you do not agree with any part of these terms, please discontinue use of the website and contact us directly for assistance.",
        ],
    },
    {
        title: "Website Information",
        body: [
            "The content on this website is provided for general information about Al Namariq Group, our services, projects, and business interests.",
            "We work to keep information accurate and current, but we do not guarantee that all content will always be complete, uninterrupted, or free from errors.",
        ],
    },
    {
        title: "Use of the Website",
        body: [
            "You agree to use this website only for lawful purposes and in a way that does not damage, disable, overload, or impair the website or its services.",
            "You must not attempt to gain unauthorized access to any part of the website, connected systems, or information not intentionally made available to you.",
        ],
    },
    {
        title: "Intellectual Property",
        body: [
            "All text, images, graphics, logos, layouts, and other materials on this website belong to Al Namariq Group or are used with permission.",
            "You may view and share website pages for personal or business reference, but you may not copy, reproduce, modify, or distribute our materials for commercial use without written approval.",
        ],
    },
    {
        title: "External Links",
        body: [
            "This website may include links to third-party websites or platforms for convenience, reference, or service access.",
            "Al Namariq Group is not responsible for the content, security, availability, or privacy practices of external websites.",
        ],
    },
    {
        title: "Limitation of Liability",
        body: [
            "To the fullest extent permitted by applicable law, Al Namariq Group will not be liable for losses or damages arising from your use of this website or reliance on its content.",
            "This includes indirect, incidental, consequential, or business-related losses, even if we have been advised of the possibility of such damages.",
        ],
    },
    {
        title: "Updates to These Terms",
        body: [
            "We may update these Terms and Conditions from time to time to reflect changes in our website, business operations, or legal requirements.",
            "The updated version will be posted on this page with a revised last updated date.",
        ],
    },
    {
        title: "Contact",
        body: [
            "For questions about these Terms and Conditions, please contact Al Namariq Group through the contact details provided on this website.",
        ],
    },
];

export default function TermsPage() {
    return (
        <LegalMain
            eyebrow="Terms"
            title="Terms and Conditions"
            intro="Please read these terms carefully before using the Al Namariq Group website or relying on information published here."
            lastUpdated="May 21, 2026"
            sections={termsSections}
        />
    );
}
