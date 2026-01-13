
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import AIEditor from './components/AIEditor';
import Services from './components/Services';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <AIEditor />
        <Services />
      </main>
      <Footer />
    </div>
  );
}

export default App;
