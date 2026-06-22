import Header from "@/components/ui-custom/Header";
import Footer from "@/components/ui-custom/Footer";
import WhatsAppFloat from "@/components/ui-custom/WhatsAppFloat";
import Hero from "@/components/sections/Hero";
import DosCaminos from "@/components/sections/DosCaminos";
import PiercingSection from "@/components/sections/PiercingSection";
import TattooSection from "@/components/sections/TattooSection";
import AyudaEstilo from "@/components/sections/AyudaEstilo";
import ComoCotizar from "@/components/sections/ComoCotizar";
import Ubicacion from "@/components/sections/Ubicacion";
import FAQSection from "@/components/sections/FAQSection";
import CTAFinal from "@/components/sections/CTAFinal";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DosCaminos />
        <PiercingSection />
        <TattooSection />
        <AyudaEstilo />
        <ComoCotizar />
        <Ubicacion />
        <FAQSection />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
