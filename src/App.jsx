import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import WhyTcongs from './components/WhyTcongs';
import Solutions from './components/Solutions';
import Process from './components/Process';
import About from './components/About';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyTcongs />
        <Solutions />
        <Process />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
