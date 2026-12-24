import Hero from '../components/Hero';
import Projects from '../components/Projects';
import PaperVisualizations from '../components/PaperVisualizations';
import About from '../components/About';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import BlogSection from '../components/BlogSection';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';

function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <PaperVisualizations />
      <About />
      <Experience />
      <Skills />
      <BlogSection />
      <Certifications />
      <Contact />
    </>
  );
}

export default Home;
