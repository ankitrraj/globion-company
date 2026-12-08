import { Hero } from "@/components/sections/Hero";
import { ProductFamily } from "@/components/sections/ProductFamily";
import { FooterNav } from "@/components/layout/FooterNav";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <ProductFamily />
      </main>
      <FooterNav />
      <Footer />
    </>
  );
}
