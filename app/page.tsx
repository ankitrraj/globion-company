import { Hero } from "@/components/sections/Hero";
import { TeamRow } from "@/components/sections/TeamRow";
import { ProductFamily } from "@/components/sections/ProductFamily";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <TeamRow />
        <ProductFamily />
      </main>
      <Footer />
    </>
  );
}
