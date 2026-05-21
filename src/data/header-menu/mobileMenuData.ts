import menuThumb from "../../../public/assets/img/menu/menu-1.png";
import { StaticImageData } from "next/image";

// Define types for our menu data
interface MenuLink {
    title: string;
    link: string;
    badge?: string;
}

interface SubMenuItem extends MenuLink {
    submenu?: MenuLink[];
}

interface MenuColumn {
    title: string;
    links: MenuLink[];
}

interface MenuItem {
    id: number;
    title: string;
    link: string;
    megaMenu: boolean;
    columns?: MenuColumn[];
    submenu?: SubMenuItem[];
    image?: {
        src: StaticImageData;
        alt: string;
    };
}

// Menu data structure
const mobileMenuData: MenuItem[] = [
    {
        id: 1,
        title: "Home",
        link: "/shop-with-slider-light",
        megaMenu: false
    },
    {
        id: 2,
        title: "About",
        link: "/about-us-light",
        megaMenu: false
    },
    {
        id: 3,
        title: "Our Divisions",
        link: "/service-4-light",
        megaMenu: false
    },
    {
        id: 4,
        title: "Pages",
        link: "#",
        megaMenu: false,
        submenu: [
            { title: "Terms and Conditions", link: "/terms-and-conditions" },
            { title: "Privacy Policy", link: "/privacy-policy" }
        ]
    },
    {
        id: 5,
        title: "Contact Us",
        link: "/contact-us-light",
        megaMenu: false
    },
    {
        id: 6,
        title: "Shop",
        link: "https://namariqgroup.ae/",
        megaMenu: false
    }
];

export default mobileMenuData;