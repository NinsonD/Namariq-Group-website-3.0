"use client";

import { servicePageTextSliderItems } from '@/data/servicePageData';
import { text_swiper_params } from '@/constants/swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

const ServiceFourBrand = () => {
  return (
    <div className="tp-brand-area pt-160 pb-200">
      <div className="tp-brand-wrapper tp-service-4-brand-primary z-index-1">
        <Swiper className="tp-brand-active fix slide-transtion" {...text_swiper_params}>
          {servicePageTextSliderItems.map((item, index) => (
            <SwiperSlide key={`service-text-slider-${index}`}>
              <div className="tp-brand-item">
                <span className="tp-brand-title">{item}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="tp-brand-wrapper tp-brand-style-2" data-bg-color="#fff">
        <Swiper className="tp-brand-active fix slide-transtion" dir="rtl" {...text_swiper_params}>
          {servicePageTextSliderItems.map((item, index) => (
            <SwiperSlide key={`service-text-slider-rtl-${index}`}>
              <div className="tp-brand-item text-color">
                <span className="tp-brand-title">{item}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ServiceFourBrand;
