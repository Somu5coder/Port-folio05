import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { CommitLog } from './components/CommitLog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneyFlow } from './components/JourneyFlow';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0a0a0a]">
        <Navbar />
        <main id="main" className="flex-1">
          <Hero />
          <About />
          <JourneyFlow />
          <CommitLog />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
