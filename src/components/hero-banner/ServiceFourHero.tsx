import { CareerShape } from '@/svg/HeroShape';
import { servicePageHero } from '@/data/servicePageData';
import React from 'react';

const renderWithBreaks = (lines: string[]) =>
  lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));

const ServiceFourHero = () => {
  return (
    <div className="tp-service-4-area tp-service-4-border p-relative">
      <div className="tp-career-shape-1">
        <span>
          <CareerShape />
        </span>
      </div>
      <div className="container container-1320">
        <div className="ar-about-us-4-hero-ptb">
          <div className="row">
            <div className="col-lg-7">
              <div className="tp-service-hero-title-box tp_fade_anim z-index-1" data-delay=".3">
                <h3 className="tp-service-4-title">{renderWithBreaks(servicePageHero.titleLines)}</h3>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="tp-service-4-text pt-150 tp_fade_anim z-index-1" data-delay=".5">
                <p>{renderWithBreaks(servicePageHero.descriptionLines)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceFourHero;
