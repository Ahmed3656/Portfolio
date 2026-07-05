import React from 'react';

import { Experience, Hero, Projects, ScrollToSection, Skills } from '@/components';

export default function Home() {
  return (
    <main className="relative flex justify-center items-center flex-col overflow-hidden mx-auto">
      <ScrollToSection />
      <div className="w-full">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
      </div>
    </main>
  );
}
