"use client";

import { servicePageProcess } from '@/data/servicePageData';
import { useVideoModal } from '@/provider/VideoProvider';
import { ServiceShapeIcon } from '@/svg/ServiesIcons';
import { VideoPlayIcon } from '@/svg';
import Image from 'next/image';
import React from 'react';

const renderWithBreaks = (lines: string[]) =>
  lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));

const ServiceProcessArea = () => {
  const { playVideo } = useVideoModal();
  const videoId = servicePageProcess.videoUrl.split('v=')[1] || '';

  return (
    <div className="tp-service-4-process-ptb pt-140 pb-140">
      <div className="container container-1230">
        <div className="row">
          <div className="col-lg-12">
            <div className="dgm-service-title-box service-4-heading z-index-1 mb-60">
              <span className="tp-section-subtitle subtitle-grey mb-15 text-black tp_fade_anim" data-delay=".3">
                {servicePageProcess.subtitle}
              </span>
              <h4 className="tp-section-title-grotesk text-black tp_fade_anim the-title" data-delay=".5">
                {servicePageProcess.titleLines[0]} <br />
                {servicePageProcess.titleLines[1]}{" "}
                <span className="p-relative">
                  {servicePageProcess.titleLines[2]}
                  <span className="tp-section-title-shape">
                    <ServiceShapeIcon />
                  </span>
                </span>
                <br />
                {servicePageProcess.titleLines[3]}
              </h4>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4">
            <div className="tp-service-4-process-wrap">
              {servicePageProcess.steps.map((step, index) => (
                <div className="tp-service-4-process-list" key={step.join('-')}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{renderWithBreaks(step)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-8">
            <div className="tp-service-4-process-wrapper pl-70 p-relative">
              <p className="pl-200 mb-50">{renderWithBreaks(servicePageProcess.descriptionLines)}</p>
              <div className="tp-service-4-process-thumb fix">
                <div className="tp_img_reveal">
                  <Image src={servicePageProcess.image} alt="Service process" width={servicePageProcess.imageWidth} height={servicePageProcess.imageHeight} />
                </div>
              </div>
              <div className="tp-service-4-process-video">
                <a
                  className="popup-video dgm-testimonial-playbtn"
                  href={servicePageProcess.videoUrl}
                  onClick={(event) => {
                    event.preventDefault();
                    playVideo(videoId);
                  }}
                >
                  <span>
                    <VideoPlayIcon />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceProcessArea;
