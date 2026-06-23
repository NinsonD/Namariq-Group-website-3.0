import ShopModernCopyright from './subComponents/ShopModernCopyright';
import Link from 'next/link';

const footerColumns = [
    {
        title: "Company",
        links: [
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about-us-light" },
            { label: "Our Divisions", href: "/service-4-light" },
            { label: "Contact Us", href: "/contact" },
        ],
    },
    {
        title: "Divisions",
        links: [
            { label: "Building Materials", href: "/service-4-light" },
            { label: "Skyline Décor", href: "/service-4-light" },
            { label: "Insulation Systems", href: "/service-4-light" },
            { label: "IT Solutions", href: "/service-4-light" },
        ],
    },
    {
        title: "Shop",
        links: [
            { label: "Online Store", href: "https://namariqgroup.ae/" },
            { label: "Water Pumps", href: "https://namariqgroup.ae/category/water-pumps" },
            { label: "Featured Products", href: "https://namariqgroup.ae/" },
            { label: "Product Enquiry", href: "/contact" },
        ],
    },
];

const ShopModernFooter = () => {
    const companyPhone = "+971 6 532 8033";
    const companyEmail = "info@namariqgroup.com";
    const companyAddress = "Head office - Second Industrial Street, Sharjah, UAE";
    const companyAddressLink = "https://www.google.com/maps/search/?api=1&query=Head+office+-+Second+Industrial+Street,+Sharjah,+UAE";

    return (
        <footer>
            {/* -- footer area start -- */}
            <div className="tp-footer-area tp-footer-shop-style pt-60 pb-30" style={{ backgroundColor: "#24392f" }}>
                <div className="container-fluid p-0">
                    <div className="tp-footer-shop-top">
                        <div className="row gx-0">
                            <div className="col-xl-3 col-lg-6 col-md-6">
                                <div className="tp-footer-shop-widget tp-footer-shop-col-1">
                                    <h4 className="tp-footer-shop-widget-title">Al Namariq Group</h4>
                                    <p className="tp-footer-shop-widget-text">
                                        A diversified UAE business group delivering building materials, interior décor, insulation, water pump, and IT solutions.
                                    </p>
                                    <Link className="tp-footer-shop-widget-contact tp-line-white" href={`mailto:${companyEmail}`}>
                                        {companyEmail}
                                    </Link>
                                </div>
                            </div>
                            {footerColumns.map((column) => (
                                <div className="col-xl-2 col-lg-6 col-md-6 col-6" key={column.title}>
                                    <div className="tp-footer-shop-widget tp-footer-shop-col-1">
                                        <h4 className="tp-footer-shop-widget-title">{column.title}</h4>
                                        <ul>
                                            {column.links.map((item) => {
                                                const isExternal = item.href.startsWith("http");

                                                return (
                                                    <li key={item.label}>
                                                        <Link
                                                            className="tp-line-white"
                                                            href={item.href}
                                                            target={isExternal ? "_blank" : undefined}
                                                            rel={isExternal ? "noopener noreferrer" : undefined}
                                                        >
                                                            {item.label}
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                            <div className="col-xl-3 col-lg-6 col-md-6">
                                <div className="tp-footer-shop-widget tp-footer-shop-col-1">
                                    <h4 className="tp-footer-shop-widget-title">Contact</h4>
                                    <div className="tp-footer-shop-widget-info">
                                        <Link className="tp-line-white" href={`tel:${companyPhone}`}>
                                            {companyPhone}
                                        </Link>
                                        <Link className="tp-line-white" href={companyAddressLink} target="_blank" rel="noopener noreferrer">
                                            {companyAddress}
                                        </Link>
                                    </div>
                                    <ul className="tp-footer-shop-widget-legal">
                                        <li><Link className="tp-line-white" href="/privacy-policy">Privacy Policy</Link></li>
                                        <li><Link className="tp-line-white" href="/terms-and-conditions">Terms & Conditions</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="tp-footer-shop-big-text">
                        <div className="row">
                            <div className="col-lg-12">
                                <h1 className="tp-hero-shop-title tp-char-animation">Al Namariq</h1>
                            </div>
                        </div>
                    </div>
                    {/*Footer copyright */}
                    <ShopModernCopyright />
                </div>
            </div>
            {/* -- footer area end -- */}

        </footer>
    );
};

export default ShopModernFooter;
