import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import AboutUsService from '@/components/service/AboutUsService';
import AboutUsHero from '@/components/hero-banner/AboutUsHero';
import AboutUsBanner from '@/components/banner/AboutUsBanner';
import InnerPageHeader from '@/layouts/headers/InnerPageHeader';
import HomeMainAbout from '@/components/about/HomeMainAbout';
import AboutUsBrand from '@/components/brand/AboutUsBrand';
import HomeMainWork from '@/components/work/HomeMainWork';
import InnerPageFooter from '@/layouts/footers/InnerPageFooter';
import aboutPageAbout from '../../../../public/assets/img/about-us/about-us-4/about-page-about.jpg';
import aboutPagePeople from '../../../../public/assets/img/about-us/about-us-4/about-page-people.png';
import aboutPageShape from '../../../../public/assets/img/about-us/about-us-4/about-page-shape.png';

const AboutUsLightMain = () => {
    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider>
                <AnimationWrapper>
                    {/* -- Begin magic cursor -- */}
                    <div id="magic-cursor" className="cursor-bg-red-2">
                        <div id="ball"></div>
                    </div>
                    {/* Global Components */}
                    <BackToTop />
                    <InnerPageHeader />
                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main>
                                <AboutUsHero />
                                <AboutUsBrand />
                                <AboutUsBanner />
                                <HomeMainAbout
                                    bgColur='#F6F6F9'
                                    spacingCls='pb-140'
                                    image={aboutPageAbout}
                                    peopleImage={aboutPagePeople}
                                    shape={aboutPageShape}
                                    introText='A diversified UAE business group delivering trusted solutions in building materials, interior décor, insulation systems, water pumps, IT technologies, and healthcare services.'
                                    description='Driven by quality, innovation, and reliability, we specialize in providing integrated solutions that support construction, technology, and healthcare industries across the UAE.'
                                    counterData={[
                                        {
                                            id: 1,
                                            title: 'Clients Served\nAcross the UAE',
                                            count: 0,
                                            suffix: '+',
                                            dataDelay: '.3',
                                        },
                                        {
                                            id: 2,
                                            title: 'Branches Operating\nAcross the Emirates',
                                            count: 0,
                                            suffix: '+',
                                            dataDelay: '.5',
                                        },
                                    ]}
                                />
                                <AboutUsService />
                                <HomeMainWork />
                            </main>
                            <InnerPageFooter />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default AboutUsLightMain;
