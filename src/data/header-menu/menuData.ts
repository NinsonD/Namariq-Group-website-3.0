import { MenuItem } from "@/types/menu-d-t";

const headerMenuData: MenuItem[] = [
  {
    id: 1,
    title: "Home",
    link: "/",
    active: true
  },
  {
    id: 2,
    title: "About",
    link: "/about-us-light"
  },
  {
    id: 3,
    title: "Our Divisions",
    link: "/service-4-light"
  },
  {
    id: 4,
    title: "Pages",
    link: "#",
    children: true,
    pluseIncon: true,
    submenus: [
      { title: "Terms and Conditions", link: "/terms-and-conditions" },
      { title: "Privacy Policy", link: "/privacy-policy" }
    ]
  },
  {
    id: 5,
    title: "Contact Us",
    link: "/contact"
  }
];

export default headerMenuData;

