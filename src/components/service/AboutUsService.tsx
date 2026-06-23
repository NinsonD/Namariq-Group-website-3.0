
import AboutUsServiceItem from './subComponents/AboutUsServiceItem';
import { ArrowSvg, ButtonBlurFilter } from '@/svg';
import Link from 'next/link';

const aboutServices = [
    { id: 1, title: "Building Materials", link: "/services/building-materials" },
    { id: 2, title: "Skyline Décor", link: "/services/skyline-dcor" },
    { id: 3, title: "Insulation Division", link: "/services/insulation-division" },
    { id: 4, title: "Pump Division", link: "/services/pump-division" },
    { id: 5, title: "IT Solutions", link: "/services/it-solutions" },
];

const AboutUsService = () => {
    return (
        <div className="creative-service-area about-us-service-compact pb-70 crative-service-title-style pt-160">
            <div className="container container-1580">
                <div className="creative-service-2-top mb-70">
                    <div className="row align-items-end">
                        <div className="col-xl-3">
                            <div className="creative-blog-subtitle-box">
                                <span className="tp-section-subtitle mb-20 fs-17 pre-circle">Our Services</span>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-7">
                            <div className="creative-blog-title-box">
                                <h4 className="tp-section-title fs-44">
                                    Delivering complete solutions across multiple industries
                                </h4>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-5">
                            <div className="creative-service-top-content">
                                <p>Al Namariq Group provides integrated solutions through specialized divisions in building materials supply, interior décor, insulation systems, water pump technology, IT solutions, and healthcare services.</p>
                                <Link href="/service-4-light" className="tp-btn-black btn-red-bg pr-15">
                                    <span className="tp-btn-black-filter-blur">
                                        <ButtonBlurFilter filterId="buttonFilter5" />
                                    </span>
                                    <span className="tp-btn-black-filter d-inline-flex align-items-center" style={{ filter: 'url(#buttonFilter5)' }}>
                                        <span className="tp-btn-black-text">See all Services</span>
                                        <span className="tp-btn-black-circle">
                                            <ArrowSvg />
                                        </span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="creative-service-wrap">
                    <div className="row">
                        <div className="offset-xl-3 col-xl-9">
                            {aboutServices.map((service, index) => (
                                <AboutUsServiceItem key={service.id} service={service} index={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUsService;
