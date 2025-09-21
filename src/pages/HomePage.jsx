import React, { memo } from 'react';
import { Header, Hero, ContentSection, Footer, Background, PerformanceMonitor } from '../components';

const HomePage = memo(() => {
  return (
    <div className="min-h-screen bg-black relative">
      <Background />
      <Header />
      <Hero />
      <ContentSection />
      <Footer />
      <PerformanceMonitor />
    </div>
  );
});

HomePage.displayName = 'HomePage';

export default HomePage;
