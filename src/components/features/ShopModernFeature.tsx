import { GuaranteedSafetyIcon, AwesomeDesignIcon, FastPerformanceIcon } from '@/svg/FeaturesIcons';

const ShopModernFeature = () => {
    const features = [
        {
            id: 1,
            title: "Trusted Brands",
            description: "Partnering with leading global and regional manufacturers to deliver quality products for every construction requirement.",
            icon: <GuaranteedSafetyIcon />,
            delay: ".3"
        },
        {
            id: 2,
            title: "Comprehensive Product Range",
            description: "From gypsum systems and insulation materials to ceiling solutions, water pumps, and construction accessories—all under one roof.",
            icon: <AwesomeDesignIcon />,
            delay: ".5"
        },
        {
            id: 3,
            title: "Dedicated Customer Service",
            description: "Committed to providing responsive support, competitive pricing, and dependable service throughout your project lifecycle.",
            icon: <FastPerformanceIcon />,
            delay: ".7"
        }
    ];

    return (
        <div className="tp-shop-feature-ptb pb-120">
            <div className="container container-1200">
                <div className="tp-shop-feature-wrap">
                    <div className="row">
                        {features.map((feature) => (
                            <div
                                key={feature.id}
                                className="col-xl-4 col-md-6 tp_fade_anim"
                                data-delay={feature.delay}
                            >
                                <div className="tp-shop-feature-item mb-30 text-center">
                                    <span>{feature.icon}</span>
                                    <h4>{feature.title}</h4>
                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopModernFeature;