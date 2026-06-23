import { getCurrentYear } from '@/utils/getCurrentYear';
import Link from 'next/link';

const ShopModernCopyright = () => {
    return (
        <div className="tp-footer-shop-copyright pt-20">
            <div className="row">
                <div className="col-lg-6">
                    <div className="tp-footer-shop-copyright-text pl-100">
                        <p>©{getCurrentYear()} Namariq Group. All Rights Reserved.</p>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="tp-footer-shop-copyright-text text-lg-end pr-100">
                        <p>
                            <Link className="tp-line-white" href="/privacy-policy">Privacy Policy</Link>
                            {" / "}
                            <Link className="tp-line-white" href="/terms-and-conditions">Terms & Conditions</Link>
                        </p>
                    </div>
                </div>
            </div> 
        </div>
    );
};

export default ShopModernCopyright;
