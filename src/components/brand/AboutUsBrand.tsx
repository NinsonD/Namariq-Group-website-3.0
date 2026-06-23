"use client"
import { brandMarqueeSwiperParams } from '@/constants/swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import React from 'react';

const AboutUsBrand: React.FC = () => {
    const slides = [
        "building materials",
        "interior décor",
        "insulation solutions",
        "water pumps",
        "IT solutions",
        "healthcare services",
    ];

    return (
        <section className="ar-about-us-4-text-area">
            <div
                className="container-fluid p-0"
                style={{
                    width: "100vw",
                    maxWidth: "100vw",
                    marginLeft: "calc(50% - 50vw)",
                    marginRight: "calc(50% - 50vw)",
                    overflow: "hidden",
                }}
            >
                <div className="row g-0">
                    <div className="col-12">
                        <div className="ar-about-us-4-text-warp title-black-color">
                            <Swiper className="tp-brand-active slide-transtion" {...brandMarqueeSwiperParams}>
                                {slides.map((slide, index) => (
                                    <SwiperSlide key={`about-us-slide-${index}`}>
                                        <h2 className="ar-about-us-4-text-title">{slide}</h2>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUsBrand;
