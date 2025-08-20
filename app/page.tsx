import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Compliance from "./components/Compliance";
import Showcase from "./components/Showcase";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Compliance />
      <Showcase />
      <CTA />
      <Footer />
    </main>
  );
}
