import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ServicesPage } from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "Web Development Services | Ahkit",
  description:
    "Custom websites, e-commerce platforms, CMS, ERP, CRM, booking systems, and scalable web applications built by Ahkit.",
};

export default function ServicesRoute() {
  return (
    <>
      <Navbar />
      <ServicesPage />
      <Footer />
    </>
  );
}
