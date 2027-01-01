import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CvViewer from './components/CvViewer';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Reveal from './components/Reveal';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Projects />
        <Experience />
        <CvViewer />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}