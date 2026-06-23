import { servicePageCards, servicePageServiceHeading } from '@/data/servicePageData';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowTwentyOne } from '@/svg/ArrowIcons';

type ServiceSolutionProps = {
  currentPage?: number;
};

const servicesPerPage = 9;

const renderWithBreaks = (lines: string[]) =>
  lines.map((line, index) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </span>
  ));

const ServiceSolution = ({ currentPage = 1 }: ServiceSolutionProps) => {
  const totalPages = Math.max(1, Math.ceil(servicePageCards.length / servicesPerPage));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = (safePage - 1) * servicesPerPage;
  const displayServices = servicePageCards.slice(startIndex, startIndex + servicesPerPage);

  const buildHref = (page: number) => (page <= 1 ? '/services' : `/services?page=${page}`);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <section className="tp-service-4-solution-area pt-135 pb-140">
      <div className="container container-1320">
        <div className="row">
          <div className="col-lg-5">
            <div className="tp-service-4-solution-subtitle pb-50 tp_fade_anim">
              <p>{servicePageServiceHeading.subtitle}</p>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="tp-service-4-solution-heading pb-100 tp_fade_anim">
              <h3 className="tp-service-4-solution-title">{renderWithBreaks(servicePageServiceHeading.titleLines)}</h3>
            </div>
          </div>
        </div>

        <div className="row">
          {displayServices.map((service) => (
            <div className="col-md-4" key={service.slug}>
              <div className="tp-service-4-solution-item mb-30">
                <div className="tp-service-4-solution-item-icon">
                  <Image src={service.icon} alt={service.title} width={service.iconWidth} height={service.iconHeight} />
                </div>
                <div className="tp-service-4-solution-item-content">
                  <h4 className="tp-service-4-solution-item-title">
                    <Link className="tp-line-black" href={service.link}>
                      {service.title}
                    </Link>
                  </h4>
                  <p>{service.shortDescription}</p>
                </div>
                <div className="tp-service-4-solution-item-btn">
                  <Link className="tp-line-black" href={service.link}>
                    View Details <span><ArrowTwentyOne /></span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 ? (
          <div className="row">
            <div className="col-lg-12">
              <div className="d-flex align-items-center justify-content-center pagination-default">
                <div className="basic-pagination">
                  <nav>
                    <ul className="tp-pagination">
                      {safePage > 1 ? (
                        <li>
                          <Link href={buildHref(safePage - 1)}>
                            <i className="fa-solid fa-arrow-left"></i>
                          </Link>
                        </li>
                      ) : null}

                      {pageNumbers.map((page) => (
                        <li key={page} className={page === safePage ? 'active' : undefined}>
                          {page === safePage ? <span>{page}</span> : <Link href={buildHref(page)}>{page}</Link>}
                        </li>
                      ))}

                      {safePage < totalPages ? (
                        <li>
                          <Link href={buildHref(safePage + 1)}>
                            <i className="fa-solid fa-arrow-right"></i>
                          </Link>
                        </li>
                      ) : null}
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default ServiceSolution;
