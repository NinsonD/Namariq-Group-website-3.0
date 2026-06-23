import LegalMain from "@/components/legal/LegalMain";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy - Al Namariq Group",
};

const privacySections = [
    {
        title: "Information We Collect",
        body: [
            "We may collect information you choose to provide when you contact us, submit an enquiry, request information, or interact with our website.",
            "This may include your name, company name, email address, phone number, message details, and any other information you voluntarily share with us.",
        ],
    },
    {
        title: "How We Use Information",
        body: [
            "We use the information we collect to respond to enquiries, provide requested information, manage business communications, improve our website, and support our services.",
            "We may also use limited technical information to understand website performance, security, and visitor experience.",
        ],
    },
    {
        title: "Cookies and Analytics",
        body: [
            "Our website may use cookies or similar technologies to improve functionality, remember preferences, and analyze general usage patterns.",
            "You can adjust your browser settings to block or delete cookies, although some parts of the website may not work as intended.",
        ],
    },
    {
        title: "Sharing Information",
        body: [
            "We do not sell personal information. We may share information with trusted service providers who help us operate the website, manage communications, or deliver business services.",
            "We may also disclose information when required by law, regulation, legal process, or a legitimate request from public authorities.",
        ],
    },
    {
        title: "Data Security",
        body: [
            "We take reasonable administrative, technical, and organizational measures to protect personal information from unauthorized access, loss, misuse, or alteration.",
            "No internet transmission or electronic storage method is completely secure, so we cannot guarantee absolute security.",
        ],
    },
    {
        title: "Data Retention",
        body: [
            "We keep personal information only for as long as reasonably necessary for the purposes described in this policy, unless a longer retention period is required or permitted by law.",
            "When information is no longer needed, we will delete, anonymize, or securely retain it according to applicable requirements.",
        ],
    },
    {
        title: "Your Choices",
        body: [
            "You may contact us to request access, correction, update, or deletion of personal information you have provided to us, subject to applicable legal and business requirements.",
            "You may also ask us to stop sending non-essential communications where such communications are being sent.",
        ],
    },
    {
        title: "Contact",
        body: [
            "For privacy-related questions or requests, please contact Al Namariq Group through the contact details provided on this website.",
        ],
    },
];

export default function PrivacyPage() {
    return (
        <LegalMain
            eyebrow="Privacy"
            title="Privacy Policy"
            intro="This Privacy Policy explains how Al Namariq Group collects, uses, and protects information shared through our website and digital communications."
            lastUpdated="May 21, 2026"
            sections={privacySections}
        />
    );
}
