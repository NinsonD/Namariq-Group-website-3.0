// Define menu data
interface MenuItem {
    title: string;
    href: string;
    subItems?: MenuItem[];
    static?:boolean
};

const menuItemsTwo: MenuItem[] = [
    { title: "Home", href: "/shop-with-slider-light" },
    { title: "About", href: "/about-us-light" },
    { title: "Our Divisions", href: "/service-4-light" },
    {
        title: "Pages",
        href: "#",
        subItems: [
            { title: "Terms and Conditions", href: "/terms-and-conditions" },
            { title: "Privacy Policy", href: "/privacy-policy" }
        ]
    },
    { title: "Contact Us", href: "/contact-us-light" },
    { title: "Shop", href: "https://namariqgroup.ae/" }
];

export default menuItemsTwo;