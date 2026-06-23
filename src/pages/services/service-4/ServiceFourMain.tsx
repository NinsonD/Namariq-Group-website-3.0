import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import ServiceProcessArea from '@/components/process/ServiceProcessArea';
import ServiceFourHero from '@/components/hero-banner/ServiceFourHero';
import ServiceFourBanner from '@/components/banner/ServiceFourBanner';
import ServiceFourBrand from '@/components/brand/ServiceFourBrand';
import ServiceBrandStrip from '@/components/brand/ServiceBrandStrip';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import InnerPageHeader from '@/layouts/headers/InnerPageHeader';
import InnerPageFooter from '@/layouts/footers/InnerPageFooter';
import ServiceSolution from '@/components/service/ServiceSolution';

type ServiceFourMainProps = {
  currentPage?: number;
};

const ServiceFourMain = ({ currentPage = 1 }: ServiceFourMainProps) => {
  return (
    <ScrollSmoothProvider>
      <CursorAndBackgroundProvider bgColor="#F8F9FA">
        <AnimationWrapper>
          <div id="magic-cursor" className="cursor-bg-red-2">
            <div id="ball"></div>
          </div>

          <BackToTop />
          <InnerPageHeader />

          <div id="smooth-wrapper">
            <div id="smooth-content">
              <main>
                <ServiceFourHero />
                <ServiceFourBanner />
                <ServiceSolution currentPage={currentPage} />
                <div className="tp-service-4-padding-area">
                  <ServiceFourBrand />
                </div>
                <ServiceProcessArea />
                <ServiceBrandStrip />
              </main>
              <InnerPageFooter />
            </div>
          </div>
        </AnimationWrapper>
      </CursorAndBackgroundProvider>
    </ScrollSmoothProvider>
  );
};

export default ServiceFourMain;
