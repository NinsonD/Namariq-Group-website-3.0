import { projectsDT } from '@/types/project-d-t';
import Image from 'next/image';
import Link from 'next/link';

const RecentWorkCard = ({ project }: { project: projectsDT }) => {
    const imageAlt = project.altText ?? `${project.title} - ${project.year ?? '2026'}`;

    return (
        <div className="tp-product-item mb-30">
            <div className="tp-product-item-thumb">
                <Link href={project.link}>
                    <Image
                        style={{ width: "100%", height: "auto" }}
                        src={project.image}
                        alt={imageAlt}
                        className="w-100"
                    />
                </Link>
            </div>
            <div className="tp-product-item-content d-flex justify-content-between align-items-center">
                <h4 className="tp-product-item-title">
                    <Link className="tp-line-black" href={project.link}>
                        {project.title}
                    </Link>
                </h4>
                <span className="tp-product-item-price">{project.year ?? project.category ?? '2025'}</span>
            </div>
        </div>
    );
};

export default RecentWorkCard;
