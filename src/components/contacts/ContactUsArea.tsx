import Image from "next/image";
import Link from "next/link";

const contactData = [
  {
    title: "Ajman Branch",
    img: "/assets/img/contact/namariq/ajman-branch.jpeg",
    email: "info@namariqgroup.com",
    phone: "Tel: +971 6 748 2713",
    phoneHref: "+97167482713",
    mapLink: "https://maps.app.goo.gl/v24wh4UkLtT683fR7",
    speed: "1.2",
  },
  {
    title: "Sharjah (main branch)",
    img: "/assets/img/contact/namariq/sharjah-main-branch.jpg",
    email: "info@namariqgroup.com",
    phone: "+971 6 532 8033",
    phoneHref: "+97165328033",
    mapLink: "https://maps.app.goo.gl/tyBBP76e13ejgpHd7",
    speed: ".9",
  },
  {
    title: "Rashidiya Branch",
    img: "/assets/img/contact/namariq/rashidiya-branch.jpeg",
    email: "info@namariqgroup.com",
    phone: "+971 4 285 8415",
    phoneHref: "+97142858415",
    mapLink: "https://maps.app.goo.gl/Uqy79j8x927cAL4B6",
    speed: "1.2",
  },
  {
    title: "Al Quoz Branch",
    img: "/assets/img/contact/namariq/al-quoz-branch.jpg",
    email: "info@namariqgroup.com",
    phone: "+971 4 330 6228",
    phoneHref: "+97143306228",
    mapLink: "https://maps.app.goo.gl/Uw5pKD5Goazb6tXw7",
    speed: ".9",
  },
  {
    title: "Al Ain Branch",
    img: "/assets/img/contact/namariq/al-ain-branch.jpeg",
    email: "info@namariqgroup.com",
    phone: "+971 3 721 7175",
    phoneHref: "+97137217175",
    mapLink: "https://maps.app.goo.gl/fSutSbYcUCd3bbPz6",
    speed: "1.2",
  },
  {
    title: "Abu Dhabi Branch",
    img: "/assets/img/contact/namariq/abu-dhabi-branch.jpeg",
    email: "info@namariqgroup.com",
    phone: "+971 2 546 8356",
    phoneHref: "+97125468356",
    mapLink: "https://maps.app.goo.gl/W5F75WFYtLAMVrfMA",
    speed: ".9",
  },
];

const ContactUsArea = () => {
  return (
    <div className="tp-contact-us-info-area pb-120">
      <div className="container container-1230">
        <div className="row">
          {contactData.map((item) => (
            <div key={item.title} className="col-xl-4 col-lg-4 col-md-6 mb-30">
              <div className="tp-contact-us-content text-center" data-speed={item.speed}>
                <div className="tp-contact-us-thumb d-flex justify-content-center">
                  <Image
                    style={{ width: "100%", height: "auto" }}
                    src={item.img}
                    alt={item.title}
                    width={1600}
                    height={1200}
                  />
                </div>
                <div className="tp-contact-us-bottom">
                  <div className="tp-contact-us-info-details">
                    <h4 className="tp-contact-us-info-title">{item.title}</h4>
                    <Link href={`mailto:${item.email}`}>{item.email}</Link>
                    <Link href={`tel:${item.phoneHref}`}>{item.phone}</Link>
                  </div>
                  <div className="tp-contact-us-btn">
                    <Link className="tp-btn-yellow-green w-100" target="_blank" rel="noopener noreferrer" href={item.mapLink}>
                      <span>
                        <span className="text-1">View Location</span>
                        <span className="text-2">View Location</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactUsArea;
