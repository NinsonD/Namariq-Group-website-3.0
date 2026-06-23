import { FooterSocialIconsTwo } from "./subComponents/FooterSocialIcons";
import { getCurrentYear } from "@/utils/getCurrentYear";
import Link from "next/link";

const footerMenuData = [
    { title: "Home", link: "/" },
    { title: "About", link: "/about-us-light" },
    { title: "Our Divisions", link: "/service-4-light" },
    { title: "Contact Us", link: "/contact" },
    { title: "Terms", link: "/terms-and-conditions" },
    { title: "Privacy Policy", link: "/privacy-policy" },
];

const InnerPageFooter = () => {
    const companyPhone = "+971 6 532 8033";
    const companyEmail = "info@namariqgroup.com";
    const companyAddress = "Head office - Second Industrial Street, Sharjah, UAE";
    const companyAddressLink = "https://www.google.com/maps/search/?api=1&query=Head+office+-+Second+Industrial+Street,+Sharjah,+UAE";

    return (
        <footer>
            <div className="tp-footer-area tp-footer-style-6 pt-120 pb-35" style={{ backgroundColor: "#1B1B1D" }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-4 col-lg-4 col-md-12">
                            <div className="tp-footer-widget tp-footer-col-1 pb-40 tp_fade_anim" data-delay=".3">
                                <h4 className="tp-footer-widget-title">Strengthening Industries Across the UAE</h4>
                                <FooterSocialIconsTwo className="tp-footer-widget-social" />
                            </div>
                        </div>
                        <div className="col-xl-5 col-lg-4 col-md-6">
                            <div className="tp-footer-widget footer-main tp-footer-col-2 pb-40 tp_fade_anim" data-delay=".5">
                                <h4 className="tp-footer-widget-title-sm pre mb-25">Quick Links</h4>
                                <div className="tp-footer-widget-menu inner-footer-quick-links">
                                    <ul>
                                        {footerMenuData.map((item) => (
                                            <li key={item.title}>
                                                <Link href={item.link}>{item.title}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="tp-footer-widget tp-footer-col-3 pb-40 mb-30 tp_fade_anim" data-delay=".7">
                                <h4 className="tp-footer-widget-title-sm pre mb-20">Contact</h4>
                                <div className="tp-footer-widget-info">
                                    <Link href={`mailto:${companyEmail}`}>{companyEmail}</Link>
                                    <Link href={`tel:${companyPhone}`}>{companyPhone}</Link>
                                </div>
                                <div className="tp-footer-widget-info">
                                    <Link href={companyAddressLink} target="_blank" rel="noopener noreferrer">
                                        {companyAddress}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="tp-copyright-area tp-copyright-style-6" style={{ backgroundColor: "#1B1B1D" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="tp-copyright-content text-center text-md-start tp_fade_anim" data-delay=".3" data-fade-from="bottom" data-ease="bounce" data-on-scroll="3">
                                <h2 className="tp-copyright-big-text">
                                    al namariq
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="tp-copyright-bottom">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="tp-copyright-left text-center text-md-start">
                                    <span>©{getCurrentYear()} Namariq Group. All Rights Reserved.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default InnerPageFooter;
