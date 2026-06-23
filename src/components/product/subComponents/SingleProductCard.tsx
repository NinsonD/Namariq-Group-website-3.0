import { ProductDT } from "@/types/product.d-t";
import Image from "next/image";
import Link from "next/link";

// Reusable Product Card Component
const ecommerceUrl = 'https://namariqgroup.ae/category/water-pumps';

const SingleProductCard = ({ product }: { product: ProductDT }) => {
    return (
        <div className="tp-product-item mb-30">
            <div className="tp-product-item-thumb">
                <Link href={ecommerceUrl}>
                    <Image style={{ width: "100%", height: "auto" }} src={product.image} alt={product.alt} className="w-100" />
                </Link>

                <div className="tp-product-item-btn">
                    <Link className="tp-action-btn text-center" href={ecommerceUrl}>
                        Shop Now
                    </Link>
                </div>
            </div>
            <div className="tp-product-item-content d-flex align-items-center">
                <h4 className="tp-product-item-title">
                    <Link className="tp-line-black" href={ecommerceUrl}>
                        {product.title}
                    </Link>
                </h4>
            </div>
        </div>

    );
};

export default SingleProductCard;
