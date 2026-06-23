import recentWorksData from '@/data/recentWorksData';
import RecentWorkCard from './subComponents/RecentWorkCard';

const ShopRecentWorksArea = ({ spacingCls = 'pt-100' }) => {
    return (
        <div className={`tp-product-related-ptb ${spacingCls}`}>
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-xl-8">
                        <div className="tp-shop-category-title-box mb-50 text-center">
                            <span className="tp-shop-section-subtitle mb-10 tp_fade_anim" data-delay=".3">
                                [skyline décor]
                            </span>
                            <h4 className="tp-shop-section-title tp_fade_anim" data-delay=".5">
                                OUR RECENT WORKS
                            </h4>
                        </div>
                    </div>
                </div>
                <div className="tp-product-related-wrap">
                    <div className="row">
                        {recentWorksData.map((project) => (
                            <div
                                key={project.id}
                                className="col-xl-3 col-lg-4 col-sm-6 tp_fade_anim"
                                data-delay={project.delay}
                            >
                                <RecentWorkCard project={project} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopRecentWorksArea;
