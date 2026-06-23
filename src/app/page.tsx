import ShopWithSliderMain from "@/pages/shops/shop-with-slider/ShopWithSliderMain";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Al Namariq Group | UAE Building Materials & Multi-Division Solutions",
  description:
    "Al Namariq Group of Companies provides building materials, interior décor, insulation systems, water pump solutions, IT technologies, and specialized services across the UAE.",
};

export default function Home() {
  return (
    <ShopWithSliderMain />
  );
}
