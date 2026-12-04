import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoMarquee } from './components/LogoMarquee';
import { WhatIDo } from './components/WhatIDo';
import { WhatICanBuild } from './components/WhatICanBuild';
import { TechStack } from './components/TechStack';
import { ProblemsSolved } from './components/ProblemsSolved';
import { Approach } from './components/Approach';
import { Bio } from './components/Bio';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <WhatIDo />
        <WhatICanBuild />
        <TechStack />
        <ProblemsSolved />
        <Approach />
        <Bio />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;
