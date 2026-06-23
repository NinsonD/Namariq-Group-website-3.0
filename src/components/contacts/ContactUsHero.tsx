import { ArrowTwenty, ArrowTwentySeven } from '@/svg/ArrowIcons';
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CareerShapeTwo } from '@/svg/HeroShape';
import Link from 'next/link';
import gsap from 'gsap';

gsap.registerPlugin(ScrollToPlugin);

const ContactUsHero = () => {
    return (
        <div className="tp-contact-us-ptb contact-career-shape p-relative">
            <div className="tp-career-shape-1">
                <span><CareerShapeTwo /></span>
            </div>
            <div className="container container-1230">
                <div className="ar-about-us-4-hero-ptb">
                    <div className="row justify-content-center">
                        <div className="col-xl-12">
                            <div className="tp-contact-us-heading tp_fade_anim" data-delay=".3">
                                <div className="ar-about-us-4-title-box d-flex align-items-center mb-20">
                                    <span className="tp-section-subtitle pre tp_fade_anim">Contact Us</span>
                                    <div className="ar-about-us-4-icon">
                                        <ArrowTwenty />
                                    </div>
                                </div>
                                <h3 className="tp-career-title pb-30 insert-breadcrumb-shape">Your Trusted Partner</h3>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4"></div>
                        <div className="col-lg-8">
                            <div className="tp-faq-text tp_fade_anim">
                                <p className="m-0">
                                    Al Namariq Group of Companies delivers innovative and reliable solutions across multiple industries,
                                    backed by decades of experience and a strong presence across the UAE.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="tp-contact-us-bottom">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="tp-contact-us-text smooth">
                                <Link href="#" onClick={(e) => {
                                    e.preventDefault();
                                    gsap.to(window, { duration: 1, scrollTo: "#down" });
                                }}>
                                    <p>  <ArrowTwentySeven />{" "}
                                        Scroll to explore</p>
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="tp-contact-us-text d-none d-md-block text-md-end">
                                <p>See in map our office</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUsHero;
