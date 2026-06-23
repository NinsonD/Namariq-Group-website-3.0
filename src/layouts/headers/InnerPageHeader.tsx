"use client"
import logoBlack from '../../../public/assets/img/logo/logo-black.png';
import useStickyHeader from '@/hooks/useStickyHeader';
import NavMenus from '../subComponents/NavMenus';
import Image from 'next/image';
import Link from 'next/link';

const InnerPageHeader = ({ containerCls = "container-1750" }) => {
    const isSticky = useStickyHeader(20);

    return (
        <>
            <div id="header-sticky" className={`tp-header-area tp-header-inner-style tp-header-ptb 
                tp-header-blur sticky-white-bg header-transparent mt-30 @@class ${isSticky ? 'header-sticky' : ''}`}>
                <div className={`container ${containerCls}`}>
                    <div className="row align-items-center">
                        <div className="col-xl-2 col-lg-6 col-6">
                            <div className="tp-header-logo">
                                <Link href="/">
                                    <Image priority width={120} className="logo-white" src={logoBlack} alt="logo black" />
                                    <Image priority width={120} className="logo-black d-none" src={logoBlack} alt="logo black" />
                                </Link>
                            </div>
                        </div>
                        <div className="col-xl-7 d-none d-xl-block">
                            <div className="tp-header-box text-center">
                                <div className="tp-header-menu tp-header-dropdown dropdown-white-bg">
                                    <nav className="tp-mobile-menu-active">
                                        <NavMenus />
                                    </nav>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-6">
                            <div className="tp-header-right text-end d-flex align-items-center justify-content-end gap-3">
                                <div className="tp-header-14-bar-wrap ml-20">
                                    <Link
                                        className="tp-header-shop-now-link"
                                        href="https://namariqgroup.ae/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Shop Now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default InnerPageHeader;
