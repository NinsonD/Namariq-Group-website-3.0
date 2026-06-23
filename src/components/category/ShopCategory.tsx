import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface CategoryItem {
  id: number;
  name: string;
  logo?: string;
  Icon?: React.ComponentType;
  delay: string;
  href: string;
}

const categories: CategoryItem[] = [
  { id: 1, name: "Building Materials", logo: "/assets/img/divisions/building-materials.png", delay: ".3", href: "/service-details-light" },
  { id: 2, name: "Skyline Décor", logo: "/assets/img/divisions/skyline-decor.png", delay: ".5", href: "/service-details-light" },
  { id: 3, name: "Insulation Division", logo: "/assets/img/divisions/insulation.png", delay: ".7", href: "/service-details-light" },
  { id: 4, name: "Pump Division", logo: "/assets/img/divisions/water-pump.png", delay: ".8", href: "/service-details-light" },
  { id: 5, name: "IT Solutions", logo: "/assets/img/divisions/IT.png", delay: "1", href: "/service-details-light" },
];

const ShopCategory: React.FC = () => {
  return (
    <div className="tp-shop-category-area tp-shop-category-bdr pb-70 pt-30">
      <div className="container container-1230">
        <div className="row justify-content-center">
          <div className="col-xl-8">
            <div className="tp-shop-category-title-box mb-50 text-center">
              <span
                className="tp-shop-section-subtitle mb-10 tp_fade_anim"
                data-delay=".3"
              >
                [ Our Divisions ]
              </span>
              <h4
                className="tp-shop-section-title tp_fade_anim"
                data-delay=".5"
              >
                Explore Our Divisions
              </h4>
            </div>
          </div>
        </div>

        <div className="row row-cols-2 row-cols-md-3 row-cols-xl-5 g-3 g-xl-4 justify-content-center">
          {categories.map(({ id, name, logo, Icon, delay, href }) => (
            <div
              key={id}
              className="col tp_fade_anim"
              data-delay={delay}
            >
              <Link href={href} className="tp-shop-category-item text-center h-100 d-flex flex-column align-items-center justify-content-center px-2 py-3">
                <div className="tp-division-logo mb-15 d-flex align-items-center justify-content-center">
                  {logo ? (
                    <Image src={logo} alt={name} width={180} height={80} className="mx-auto" />
                  ) : Icon ? (
                    <div style={{ width: 180, height: 80 }} className="d-flex align-items-center justify-content-center mx-auto">
                      <Icon />
                    </div>
                  ) : null}
                </div>
                <span>{name}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopCategory;
