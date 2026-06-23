import { servicePageHero } from '@/data/servicePageData';
import Image from 'next/image';
import Link from 'next/link';

const ServiceFourBanner = () => {
  return (
    <div className="tp-service-4-banner-area p-relative">
      <div className="tp-service-4-bg-shape">
        <Image
          src={servicePageHero.backgroundImage}
          alt={servicePageHero.titleLines.join(' ')}
          width={servicePageHero.backgroundWidth}
          height={servicePageHero.backgroundHeight}
        />
      </div>
      <div className="container container-1320">
        <div className="row">
          <div className="col-lg-12">
            <div className="tp-service-4-banner-breadcrumb p-relative pb-25">
              <span>
                <Link href="/">Home</Link>
              </span>
              <span>{servicePageHero.breadcrumb}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="ar-banner-wrap ar-about-us-4">
        <Image
          src={servicePageHero.image}
          alt={servicePageHero.titleLines.join(' ')}
          width={servicePageHero.imageWidth}
          height={servicePageHero.imageHeight}
          className="w-100"
          data-speed=".8"
        />
      </div>
    </div>
  );
};

export default ServiceFourBanner;
