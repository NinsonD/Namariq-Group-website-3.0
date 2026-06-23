"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

const ShopModernTextSlider = ({ varientClass = "shop-text-slider-style" }) => {
    const products = [
        "Acoustic Ceiling Solutions",
        "Gypsum Ceilings",
        "Acoustic Ceilings",
        "Mineral Fiber Ceilings",
        "Grid Ceiling Systems",
        "Wooden Ceiling Panels",
        "Metal Ceiling Systems",
        "Baffle Ceilings",
        "Stretch Fabric Ceilings",
        "External & Weather-Resistant Ceilings",
        "Drywall Partition Systems",
        "Fire-Rated Partitions",
        "Acoustic & Soundproof Partitions",
        "Wall Lining Systems",
        "Cement Board Partitions",
        "EIFS Systems",
        "Soffit Insulation",
        "Cement Board Cladding",
        "Thermal Insulation Systems",
        "Acoustic Wall Panels",
        "Interior & Exterior Wall Finishes",
        "Turnkey Interior Fit-Out",
        "Design Coordination & Planning",
        "Material Procurement",
        "Ceiling, Partition & Cladding Execution",
        "MEP Coordination",
        "Project Management & Handover",
        "Commercial Renovations",
        "Hospitality Refurbishment",
        "Retail & Office Remodeling",
        "Interior Upgrades & Space Optimization",
    ];

    const marqueeItems = [...products, ...products];

    return (
        <div className={`shop-text-slider-area ${varientClass}`}>
            <div className="shop-text-slider-wrap">
                <Swiper
                    className="shop-text-slider-active slide-transtion"
                    modules={[FreeMode, Autoplay]}
                    loop={true}
                    speed={12000}
                    slidesPerView="auto"
                    freeMode={true}
                    spaceBetween={16}
                    centeredSlides={true}
                    allowTouchMove={false}
                    autoplay={{
                        delay: 1,
                        disableOnInteraction: false,
                    }}
                >
                    {marqueeItems.map((product, index) => (
                        <SwiperSlide key={`text-slide-${index}`}>
                            <div className="shop-text-slider-item">
                                <span>{product}</span>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default ShopModernTextSlider;
