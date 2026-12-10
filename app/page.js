import Preloader from '../components/Preloader';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import ScatterQuote from '../components/ScatterQuote';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Background from '../components/Background';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import PortfolioScripts from '../components/PortfolioScripts';

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <ScatterQuote />
        <Projects />
        <Skills />
        <Background />
        <Contact />
      </main>
      <Footer />
      <PortfolioScripts />
    </>
  );
}
