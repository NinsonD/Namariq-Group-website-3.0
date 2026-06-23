import { shopBrandLogos } from '@/data/shopBrandData';
import Image from 'next/image';
import type { CSSProperties } from 'react';

type BrandLogo = {
  id: number;
  src: string;
  alt: string;
};

type ServiceBrandStripProps = {
  logos?: BrandLogo[];
  durationSeconds?: number;
};

const ServiceBrandStrip = ({ logos = shopBrandLogos, durationSeconds = 55 }: ServiceBrandStripProps) => {
  const marqueeStyle = {
    '--shop-brand-duration': `${durationSeconds}s`,
  } as CSSProperties;

  return (
    <div className="dgm-brand-area shop-brand-area fix">
      <div className="dgm-brand-wrapper">
        <div className="dgm-brand-active shop-brand-active shop-brand-marquee" style={marqueeStyle}>
          <div className="shop-brand-marquee-track">
            {[false, true].map((duplicate) => (
              <div
                key={duplicate ? 'duplicate' : 'primary'}
                className="shop-brand-marquee-group"
                aria-hidden={duplicate || undefined}
              >
                {logos.map((brand) => (
                  <div className="shop-brand-marquee-item" key={`${duplicate ? 'duplicate' : 'primary'}-${brand.id}`}>
                    <div className="dgm-brand-item">
                      <Image src={brand.src} alt={duplicate ? '' : brand.alt} width={320} height={150} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceBrandStrip;
