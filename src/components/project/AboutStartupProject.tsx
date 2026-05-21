import Link from 'next/link';

const AboutStartupProject = () => {
    return (
        <div className="crp-project-area tp-panel-pin-area pt-140 mb-150">
            <div className="container container-1330">
                <div className="row">
                    <div className="col-xl-5">
                        <div className="crp-project-title-box tp-panel-pin">
                            <h4 className="tp-section-title-teko fs-150 mb-50 tp_fade_anim" data-delay=".3">Our recent <span>projects</span></h4>
                            <div className="tp_fade_anim" data-delay=".5" data-fade-from="top" data-ease="bounce">
                                <Link className="tp-btn-yellow-border" href="/portfolio-col-3-light">
                                    <span>
                                        <span className="text-1">See All Projects</span>
                                        <span className="text-2">See All Projects</span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-7">
                        <div className="crp-project-right">
                            <div className="tp-work-item about-us-3-bg tp-panel-pin mb-15">
                                <div className="tp-work-number p-relative">
                                    <span></span>
                                    <i>01</i>
                                </div>
                                <div className="tp-work-content">
                                    <h4 className="tp-work-title">Consultation</h4>
                                    <p>We listen stories of user to understand pain points and give a rough estimate about cost and time-frame.</p>
                                </div>
                            </div>
                            <div className="tp-work-item about-us-3-bg tp-panel-pin mb-15">
                                <div className="tp-work-number p-relative">
                                    <span></span>
                                    <i>02</i>
                                </div>
                                <div className="tp-work-content">
                                    <h4 className="tp-work-title">Planning</h4>
                                    <p>Our experts plan the project by selecting the right materials, systems, and technologies for efficient execution.</p>
                                </div>
                            </div>
                            <div className="tp-work-item about-us-3-bg tp-panel-pin mb-15">
                                <div className="tp-work-number p-relative">
                                    <span></span>
                                    <i>03</i>
                                </div>
                                <div className="tp-work-content">
                                    <h4 className="tp-work-title">Supply & Implementation</h4>
                                    <p>We deliver high-quality products and services through our specialized divisions with reliable project support.</p>
                                </div>
                            </div>
                            <div className="tp-work-item about-us-3-bg tp-panel-pin mb-15">
                                <div className="tp-work-number p-relative">
                                    <span></span>
                                    <i>04</i>
                                </div>
                                <div className="tp-work-content">
                                    <h4 className="tp-work-title">Support & Maintenance</h4>
                                    <p>Our team ensures long-term reliability through continuous support, maintenance services, and technical assistance.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutStartupProject;