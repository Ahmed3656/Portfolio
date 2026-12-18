import React from 'react';

import { About, ContactSection, Experience, Hero, Statement, Toolbox, Work, Writing } from '@/components';

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Statement />
      <Experience />
      <Work />
      <Writing />
      <Toolbox />
      <About />
      <ContactSection />
    </main>
  );
}
