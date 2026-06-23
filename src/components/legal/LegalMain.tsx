import aboutShape from "../../../public/assets/img/about-us/about-us-4/about-us-4-shape-1.png";
import teamBg from "../../../public/assets/img/team/team-bg.png";
import CursorAndBackgroundProvider from "@/components/provider/CustomCursorProvider";
import ScrollSmoothProvider from "@/components/provider/ScrollSmoothProvider";
import AnimationWrapper from "@/components/shared/Animation/AnimationWrapper";
import BackToTop from "@/components/shared/BackToTop/BackToTop";
import InnerPageHeader from "@/layouts/headers/InnerPageHeader";
import HomeMainFooter from "@/layouts/footers/HomeMainFooter";
import { CareerShape } from "@/svg/HeroShape";
import { ArrowTwenty } from "@/svg/ArrowIcons";
import Image from "next/image";

type LegalSection = {
    title: string;
    body: string[];
};

type LegalMainProps = {
    eyebrow: string;
    title: string;
    intro: string;
    lastUpdated: string;
    sections: LegalSection[];
};

const LegalMain = ({ eyebrow, title, intro, lastUpdated, sections }: LegalMainProps) => {
    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider bgColor="#fff">
                <AnimationWrapper>
                    <div id="magic-cursor" className="cursor-bg-red-2">
                        <div id="ball"></div>
                    </div>

                    <BackToTop />
                    <InnerPageHeader />

                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main>
                                <div className="ar-hero-area p-relative" style={{ backgroundImage: `url(${teamBg.src})` }}>
                                    <div className="tp-career-shape-1">
                                        <span><CareerShape /></span>
                                    </div>
                                    <div className="container container-1230">
                                        <div className="ar-about-us-4-hero-ptb">
                                            <div className="row justify-content-center">
                                                <div className="col-xl-12">
                                                    <div className="ar-hero-title-box tp_fade_anim" data-delay=".3">
                                                        <div className="ar-about-us-4-title-box d-flex align-items-center mb-20">
                                                            <span className="tp-section-subtitle pre tp_fade_anim">{eyebrow}</span>
                                                            <div className="ar-about-us-4-icon">
                                                                <ArrowTwenty />
                                                            </div>
                                                        </div>
                                                        <h1 className="tp-career-title pb-30">
                                                            {title.split(" ")[0]} <span className="shape-1"><Image src={aboutShape} alt="decorative title shape" /></span>
                                                            <br />{title.split(" ").slice(1).join(" ")}
                                                        </h1>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-lg-4"></div>
                                                <div className="col-lg-8">
                                                    <div className="tp-faq-text tp_fade_anim">
                                                        <p>{intro}</p>
                                                        <p className="mb-0">Last updated: {lastUpdated}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <section className="pt-120 pb-120">
                                    <div className="container container-1230">
                                        <div className="row justify-content-center">
                                            <div className="col-xl-9 col-lg-10">
                                                <div className="tp_fade_anim">
                                                    {sections.map((section, index) => (
                                                        <article className="mb-50" key={section.title}>
                                                            <span className="tp-section-subtitle pre mb-15 d-inline-block">
                                                                {String(index + 1).padStart(2, "0")}
                                                            </span>
                                                            <h2 className="mb-20">{section.title}</h2>
                                                            {section.body.map((paragraph) => (
                                                                <p key={paragraph} className="mb-15">
                                                                    {paragraph}
                                                                </p>
                                                            ))}
                                                        </article>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </main>
                            <HomeMainFooter bgColor="#F6F6F9" buttonCls="tp-footer-white-style" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default LegalMain;
