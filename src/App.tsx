import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import CaseStudy from './components/CaseStudy';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Achievements />
      <CaseStudy />
      <Contact />
    </div>
  );
}

export default App;
