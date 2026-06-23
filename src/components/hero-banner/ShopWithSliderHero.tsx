
"use client"
import sliderBg1 from "../../../public/assets/img/shop-home/slider/shop-slider-1.png";
import sliderBg2 from "../../../public/assets/img/shop-home/slider/shop-slider-3.png";
import sliderBg3 from "../../../public/assets/img/shop-home/slider/shop-slider-2.jpg";
import type { StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import { SwiperSlide, Swiper } from "swiper/react";
import { ArrowHeroIcon } from "@/svg/ArrowIcons";
import Link from "next/link";

type HeroButton = {
    label: string;
    link: string;
    className: string;
    style?: CSSProperties;
};

type HeroSlide = {
    subtitle: string;
    title: ReactNode;
    description: string;
    buttons: HeroButton[];
    bg?: StaticImageData;
    video?: string;
};

const ShopWithSliderHero = () => {
    const slides: HeroSlide[] = [
        {
            subtitle: "Building Materials · IT · Interiors · Engineering",
            title: (<><span>Building Growth <br /> Across Industries</span></>),
            description: "A diversified business group committed to innovation, quality, and customer satisfaction. We provide reliable products, professional services, and sustainable solutions that help businesses and communities grow.",
            buttons: [
                { label: "Contact Us", link: "/contact", className: "tp-btn tp-btn-black-text", style: { marginLeft: 16 } },
            ],
            bg: sliderBg1,
        },
        {
            subtitle: "Construction · Industrial · Digital Services",
            title: (<><span>Driving Innovation. <br /> Delivering Excellence.</span></>),
            description: "With a strong commitment to quality and performance, Al Namariq Group serves multiple industries through specialized divisions and experienced professionals.",
            buttons: [
                { label: "Our Services", link: "/services", className: "tp-btn tp-btn-black-text" },
            ],
            bg: sliderBg2,
        },
        {
            subtitle: "Materials · IT · Engineering · Trading",
            title: (<><span>Your Trusted <br /> Business Partner</span></>),
            description: "Providing end-to-end solutions with industry expertise, dependable support, and a customer-first approach.",
            buttons: [
                { label: "Get Started", link: "/contact", className: "tp-btn tp-btn-black-text" },
            ],
            bg: sliderBg3,
        },
        {
            subtitle: "Interiors · Materials · Craftsmanship",
            title: (<><span>Spaces That Inspire. <br /> Solutions That Endure.</span></>),
            description: "From thoughtfully selected materials to complete interior solutions, Al Namariq Group helps create spaces built for comfort, performance, and lasting value.",
            buttons: [
                { label: "Explore Our Divisions", link: "/service-4-light", className: "tp-btn tp-btn-black-text" },
            ],
            video: "/assets/video/al-namariq-hero.mp4",
        },
    ];

    return (
        <div className="tp-hero-shop-2-slider-area p-relative fix">
            <div className="swiper tp-hero-shop-2-active p-relative fix">
                <div className="swiper-wrapper">
                    <Swiper
                        modules={[Navigation, Pagination, EffectFade]}
                        slidesPerView={1}
                        effect='fade'
                        loop={true}
                        pagination={{
                            el: ".tp-hero-shop-dot",
                            clickable: true,
                        }}
                        navigation={{
                            prevEl: '.tp-hero-shop-prev',
                            nextEl: '.tp-hero-shop-next',
                        }}
                    >
                        {slides.map((slide, index) => (
                            <SwiperSlide key={index}>
                                <div className="tp-hero-shop-2-slider-item">
                                    <div className="container container-1230">
                                        <div className="row justify-content-center">
                                            <div className="col-lg-8">
                                                <div className="tp-hero-shop-2-slider-wrapper text-center">
                                                    <span className="tp-hero-shop-2-slider-sub">
                                                        {slide.subtitle}
                                                    </span>
                                                    <h3 className="tp-hero-shop-2-slider-title">
                                                        {slide.title}
                                                    </h3>
                                                    <p className="tp-hero-shop-2-slider-desc">
                                                        {slide.description}
                                                    </p>
                                                    <div className="tp-hero-shop-2-slider-btn">
                                                        {slide.buttons?.map((button, btnIndex) => (
                                                            <Link
                                                                key={btnIndex}
                                                                href={button.link}
                                                                className={button.className}
                                                                style={button.style}
                                                            >
                                                                {button.label}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* bg image */}
                                    <div
                                        className="tp-hero-shop-2-slider-bg"
                                        style={slide.bg ? { backgroundImage: `url(${slide.bg.src})` } : undefined}
                                    >
                                        {slide.video && (
                                            <video
                                                className="tp-hero-shop-2-slider-video"
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                preload="metadata"
                                                aria-hidden="true"
                                            >
                                                <source src={slide.video} type="video/mp4" />
                                            </video>
                                        )}
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                {/* arrows */}
                <div className="tp-hero-shop-arrow d-none d-sm-block">
                    <button className="tp-hero-shop-prev">
                        <span>
                            <ArrowHeroIcon direction="left" />
                        </span>
                    </button>
                    <button className="tp-hero-shop-next">
                        <span>
                            <ArrowHeroIcon direction="right" />
                        </span>
                    </button>
                </div>

                {/* dots */}
                <div className="tp-hero-shop-dot text-center z-index-3"></div>
            </div>
        </div>
    );
};

export default ShopWithSliderHero;
