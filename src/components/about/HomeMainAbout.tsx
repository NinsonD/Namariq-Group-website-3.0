import aboutShape from "../../../public/assets/img/home-01/about/about-shape-1.png"
import aboutImgOne from "../../../public/assets/img/home-01/about/about-1.jpg"
import aboutAvater from "../../../public/assets/img/home-01/about/about-avater.png"
import HomeMainCounter, { CounterItem } from "../counter/HomeMainCounter";
import Image, { StaticImageData } from "next/image";

interface aboutPropsDT {
    bgColur?: string;
    spacingCls?: string;
    subtitle?: string;
    introText?: string;
    description?: string;
    image?: StaticImageData;
    shape?: StaticImageData;
    peopleImage?: StaticImageData;
    counterData?: CounterItem[];
}

const HomeMainAbout = ({
    bgColur,
    spacingCls = "pb-120",
    subtitle = "WHO WE ARE",
    introText = "A diversified UAE business group delivering trusted solutions in building materials, interior décor, insulation systems, water pump solutions, and IT technologies.",
    description = "Reliable supply, specialist execution, and long-term partnerships across the UAE.",
    image = aboutImgOne,
    shape = aboutShape,
    peopleImage = aboutAvater,
    counterData,
}: aboutPropsDT) => {
    return (
        <div className={`tp-about-area pt-140 ${spacingCls} tp-bounce-trigger`} style={{ backgroundColor: bgColur }}>
            <div className="container">
                <div className="tp-about-box p-relative">
                    <div className="tp-about-shape-1 tp-bounce d-none d-md-block">
                        <Image style={{ width: "100%", height: "auto" }} src={shape} alt="about-shape" />
                    </div>
                    <div className="row">
                        <div className="col-xl-3">
                            <div className="tp-about-title-box">
                                <span className="tp-section-subtitle pre tp_fade_anim">{subtitle}</span>
                            </div>
                        </div>

                        <div className="col-xl-9">
                            <div className="tp-about-wrap">
                                <div className="tp-about-text tp_fade_anim">
                                    <p>
                                        {introText}
                                    </p>
                                </div>
                                <div className="row">
                                    <div className="col-xl-5 col-lg-4 col-md-5">
                                        <div className="tp-about-thumb">
                                            <Image style={{ width: "100%", height: "auto" }} data-speed=".8" src={image} alt="about-image" />
                                        </div>
                                    </div>
                                    <div className="col-xl-7 col-lg-8 col-md-7">
                                        <div className="tp-about-funcact-wrap">
                                            <div className="tp-about-avater-info">
                                                <Image className="tp_fade_anim" data-delay=".3"
                                                    data-fade-from="right" src={peopleImage} alt="about-avater" />
                                                <div className="tp_text_anim">
                                                    <p>{description}</p>
                                                </div>
                                            </div>
                                            {/* counter area */}
                                            <HomeMainCounter counterData={counterData} />
                                            {/* counter area end */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeMainAbout;
