import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import ClientLogos from "./components/sections/ClientLogos";
import Services from "./components/sections/Services";
import MarketingResults from "./components/sections/MarketingResults";
import WhyChoose from "./components/sections/WhyChoose";
import Industries from "./components/sections/Industries";
import AIFocus from "./components/sections/AIFocus";
import Process from "./components/sections/Process";
import Testimonials from "./components/sections/Testimonials";
import CTA from "./components/sections/CTA";
import Contact from "./components/sections/Contact";
import WhatsAppFloat from "./components/ui/WhatsAppFloat";
import ChatBot from "./components/ui/ChatBot";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header />
      <Hero />
      <ClientLogos />
      <Services />
      <MarketingResults />
      <WhyChoose />
      <Industries />
      <AIFocus />
      <Process />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat phoneNumber="+1234567890" />
      <ChatBot />
    </main>
  );
}
