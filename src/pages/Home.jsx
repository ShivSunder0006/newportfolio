import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import PaperVisualizations from '../components/PaperVisualizations';
import BlogSection from '../components/BlogSection';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';

function Home() {
  return (
    <div className="w-full">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <PaperVisualizations />
      <BlogSection />
      <Certifications />
      <Contact />
    </div>
  );
}

export default Home;
