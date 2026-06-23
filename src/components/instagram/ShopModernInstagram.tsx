"use client"
import product1 from "../../../public/assets/img/product/featured-products/featured-product-01.jpg";
import product2 from "../../../public/assets/img/product/featured-products/featured-product-02.jpg";
import product3 from "../../../public/assets/img/product/featured-products/featured-product-03.png";
import product4 from "../../../public/assets/img/product/featured-products/featured-product-04.jpeg";
import product5 from "../../../public/assets/img/product/featured-products/featured-product-05.jpg";
import product6 from "../../../public/assets/img/product/featured-products/featured-product-06.jpg";
import product7 from "../../../public/assets/img/product/featured-products/featured-product-07.jpg";
import product8 from "../../../public/assets/img/product/featured-products/featured-product-08.jpg";
import product9 from "../../../public/assets/img/product/featured-products/featured-product-09.jpg";
import product10 from "../../../public/assets/img/product/featured-products/featured-product-10.png";
import product11 from "../../../public/assets/img/product/featured-products/featured-product-11.jpg";
import product12 from "../../../public/assets/img/product/featured-products/featured-product-12.webp";
import product13 from "../../../public/assets/img/product/featured-products/featured-product-13.webp";
import product14 from "../../../public/assets/img/product/featured-products/featured-product-14.webp";
import product15 from "../../../public/assets/img/product/featured-products/featured-product-15.webp";
import product16 from "../../../public/assets/img/product/featured-products/featured-product-16.webp";
import product17 from "../../../public/assets/img/product/featured-products/featured-product-17.webp";
import product18 from "../../../public/assets/img/product/featured-products/featured-product-18.webp";
import product19 from "../../../public/assets/img/product/featured-products/featured-product-19.webp";
import product20 from "../../../public/assets/img/product/featured-products/featured-product-20.jpg";
import product21 from "../../../public/assets/img/product/featured-products/featured-product-21.webp";
import product22 from "../../../public/assets/img/product/featured-products/featured-product-22.jpg";
import { Instagram_swiper_params } from "@/constants/swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import Link from "next/link";

const shopUrl = "https://namariqgroup.ae/";

const featuredProducts = [
    { id: 1, image: product1, alt: "Ductile iron manhole cover" },
    { id: 2, image: product2, alt: "Knauf premium premix joint compound" },
    { id: 3, image: product3, alt: "Pressdrive pump controller" },
    { id: 4, image: product4, alt: "Stanley chalk line reel with line level" },
    { id: 5, image: product5, alt: "Hilti fastening tool" },
    { id: 6, image: product6, alt: "Knauf drywall screws box" },
    { id: 7, image: product7, alt: "Knauf fiber glass joint tape" },
    { id: 8, image: product8, alt: "Gypsemna self drilling screws box" },
    { id: 9, image: product9, alt: "Chrome hand shower" },
    { id: 10, image: product10, alt: "Perforated acoustic ceiling panel" },
    { id: 11, image: product11, alt: "El Khayyat gypsum powder" },
    { id: 12, image: product12, alt: "Everest cement fibre board" },
    { id: 13, image: product13, alt: "Cement board sheets" },
    { id: 14, image: product14, alt: "Gypsum board sheet" },
    { id: 15, image: product15, alt: "Cement board close-up" },
    { id: 16, image: product16, alt: "Green gypsum board" },
    { id: 17, image: product17, alt: "Donn main tee ceiling grid" },
    { id: 18, image: product18, alt: "T24 wall angle" },
    { id: 19, image: product19, alt: "Donn cross tee ceiling grid" },
    { id: 20, image: product20, alt: "Furring channel" },
    { id: 21, image: product21, alt: "Knauf Danoline solopanel" },
    { id: 22, image: product22, alt: "Knauf main C channel" },
];

const ShopModernInstagram = () => {
    return (
        <div className="tp-shop-instagram-area p-relative">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="tp-product-instagram-heading text-center mb-50">
                            <h4 className="tp-shop-section-title">Featured Products</h4>
                            <p>Quality materials. Trusted brands. Reliable solutions for every construction project.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-fluid p-0">
                <div className="row gx-0">
                    <div className="col-xl-12">
                        <Swiper
                            className='ai-instagram-active'
                            {...Instagram_swiper_params}
                        >
                            {featuredProducts.map((product) => (
                                <SwiperSlide key={product.id}>
                                    <div className="tp-shop-instagram-item">
                                        <Link className="tp-shop-instagram-link" href={shopUrl} aria-label={`Shop now: ${product.alt}`}>
                                            <Image style={{ width: "100%", height: "100%" }} src={product.image} alt={product.alt} />
                                            <span className="tp-shop-instagram-icon">Shop Now</span>
                                        </Link>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopModernInstagram;
