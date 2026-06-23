import { servicePagePricing } from '@/data/servicePageData';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const renderWithBreaks = (lines: string[]) =>
  lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));

const renderPrice = (price: number) =>
  `${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AED`;

const ServicePricing = () => {
  return (
    <section className="tp-service-4-price-ptb z-index-1 pb-140">
      <div className="tp-service-4-price-shape">
        <Image
          src={servicePagePricing.shapeImage}
          alt={servicePagePricing.titleLines.join(' ')}
          width={servicePagePricing.shapeWidth}
          height={servicePagePricing.shapeHeight}
        />
      </div>
      <div className="container container-1230">
        <div className="row">
          <div className="col-lg-12">
            <div className="dgm-service-title-box text-center z-index-1 mb-60">
              <span className="tp-section-subtitle subtitle-grey mb-15 text-black tp_fade_anim" data-delay=".3">
                {servicePagePricing.subtitle}
              </span>
              <h4 className="tp-section-title-grotesk text-black tp_fade_anim" data-delay=".5">
                {renderWithBreaks(servicePagePricing.titleLines)}
              </h4>
            </div>

            <div className="app-price-tab-wrap mb-30 tp_fade_anim d-flex justify-content-center" data-delay=".7">
              <div className="ai-price-tab tp-marker-tab d-inline-flex justify-content-center p-relative">
                <ul className="nav nav-tab" id="myTab" role="tablist">
                  <li className="nav-items" role="presentation">
                    <button
                      className="nav-links active"
                      id="home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#home-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="home-tab-pane"
                      aria-selected="true"
                    >
                      Monthly
                    </button>
                  </li>
                  <li className="nav-items" role="presentation">
                    <button
                      className="nav-links"
                      id="profile-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#profile-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="profile-tab-pane"
                      aria-selected="false"
                    >
                      Yearly
                    </button>
                  </li>
                </ul>
                <span id="lineMarker"></span>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div className="app-price-box app-price-service">
              <div className="tab-content" id="myTabContent">
                <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabIndex={0}>
                  <div className="row">
                    {servicePagePricing.monthly.map((plan) => (
                      <div className="col-lg-4 col-md-6" key={`${plan.title}-${plan.expiration}`}>
                        <div className="crp-price-item active">
                          <div className="crp-price-head">
                            <span>{plan.title}</span>
                            <div className="d-flex align-items-end flex-wrap mb-15">
                              <h4>{renderPrice(plan.price)} </h4>
                              <i>/ {plan.expiration}</i>
                            </div>
                            <p>{plan.shortDescription}</p>
                          </div>
                          <div className="crp-price-list">
                            <ul>
                              {plan.description.map((feature) => (
                                <li key={feature}>{feature}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="app-price-btn-box">
                            <div className="animated-border-box radius-style-2 w-100">
                              <Link className="tp-btn-gradient sm w-100 text-center" href={plan.btnUrl}>
                                {plan.btnText}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabIndex={0}>
                  <div className="app-price-box app-price-inner-style">
                    <div className="row">
                      {servicePagePricing.yearly.map((plan) => (
                        <div className="col-lg-4 col-md-6" key={`${plan.title}-${plan.expiration}`}>
                          <div className="crp-price-item active">
                            <div className="crp-price-head">
                              <span>{plan.title}</span>
                              <div className="d-flex align-items-end flex-wrap mb-15">
                                <h4>{renderPrice(plan.price)} </h4>
                                <i>/ {plan.expiration}</i>
                              </div>
                              <p>{plan.shortDescription}</p>
                            </div>
                            <div className="crp-price-list">
                              <ul>
                                {plan.description.map((feature) => (
                                  <li key={feature}>{feature}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="app-price-btn-box">
                              <div className="animated-border-box radius-style-2 w-100">
                                <Link className="tp-btn-gradient sm w-100 text-center" href={plan.btnUrl}>
                                  {plan.btnText}
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicePricing;
