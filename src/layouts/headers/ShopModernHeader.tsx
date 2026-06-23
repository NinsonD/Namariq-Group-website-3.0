"use client"
import logoWhite from '../../../public/assets/img/logo/logo-white.png';
import logoShop from '../../../public/assets/img/logo/logo-shop.png';
import OffCanvasPanel from '@/components/offcanvas/OffCanvasPanel';
import useStickyHeader from '@/hooks/useStickyHeader';
import NavMenus from '../subComponents/NavMenus';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ShopModernHeaderProps {
    variantClass?: string;
    useWhiteLogo?: boolean;
}

const ShopModernHeader: React.FC<ShopModernHeaderProps> = ({ variantClass = "", useWhiteLogo = false }) => {
    const [openOffCanvas, setOpenOffCanvas] = useState(false);
    const isSticky = useStickyHeader(20);

    return (
        <>
            <header className="tp-header-shop-area header-transparent pt-10">
                <div className="container-fluid">
                    <div id="header-sticky" className={`tp-header-shop-wrap ${variantClass} tp-header-blur sticky-white-bg ${isSticky ? 'header-sticky' : ''}`}
                    >
                        <div className="row align-items-center">
                            {/* Navigation Menu */}
                            <div className="col-xl-5 d-none d-xl-block">
                                <div className="tp-header-shop-menu tp-header-dropdown dropdown-white-bg">
                                    <nav className="tp-mobile-menu-active">
                                        <NavMenus />
                                    </nav>
                                </div>
                            </div>

                            {/* Logo */}
                            <div className="col-xl-2 col-lg-6 col-md-6 col-6">
                                <div className="tp-header-shop-logo text-xl-center">
                                    <Link href="/shop-with-slider-light">
                                        {useWhiteLogo ? (
                                            <>
                                                <Image className="logo-1" width={120} src={logoWhite} alt="logo" />
                                                <Image className="logo-2" width={120} src={logoShop} alt="logo" />
                                            </>
                                        ) : (
                                            <Image width={120} src={logoShop} alt="logo" />
                                        )}
                                    </Link>
                                </div>
                            </div>

                            {/* Header Actions */}
                            <div className="col-xl-5 col-lg-6 col-md-6 col-6">
                                <div className="tp-header-shop-right d-flex align-items-center justify-content-end">
                                    <div className="tp-header-shop-action">
                                        <ul>
                                            <li>
                                                {/* Mobile Menu Toggle */}
                                                <div className="tp-header-10-offcanvas d-xl-none">
                                                    <div className="tp-header-bar">
                                                        <button onClick={() => setOpenOffCanvas(true)} className="tp-offcanvas-open-btn">
                                                            <i></i>
                                                            <i></i>
                                                            <i></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="d-none d-md-block">
                                                <Link href="https://namariqgroup.ae/" target="_blank" rel="noopener noreferrer">Shop</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* off canvas */}
            <OffCanvasPanel openOffcanvas={openOffCanvas} setOpenOffcanvas={setOpenOffCanvas} />
            {/* off canvas */}
        </>
    );
};

export default ShopModernHeader;
