import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ProcessTimeline from './components/ProcessTimeline';
import IdeaValidator from './components/IdeaValidator';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Default to business (dark) mode
  const [theme, setTheme] = useState<'silk' | 'business'>('business');

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    
    // Also toggle the 'dark' class for any manual Tailwind dark: overrides if needed
    if (theme === 'business') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'silk' ? 'business' : 'silk');
  };

  return (
    <div className="min-h-screen bg-base-100 text-base-content overflow-x-hidden transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Services />
        <ProcessTimeline />
        <IdeaValidator />
      </main>
      <Footer />
    </div>
  );
};

export default App;