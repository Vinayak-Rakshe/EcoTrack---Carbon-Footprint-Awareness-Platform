import React from 'react';
import { EcoProvider, useEco } from './context/EcoContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Calculator from './pages/Calculator';
import Dashboard from './pages/Dashboard';
import Recommendations from './pages/Recommendations';
import History from './pages/History';
import Learn from './pages/Learn';

function MainAppContent() {
  const { activePage } = useEco();

  // Route map to load active page
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home key="home" />;
      case 'calculator':
        return <Calculator key="calculator" />;
      case 'dashboard':
        return <Dashboard key="dashboard" />;
      case 'tips':
        return <Recommendations key="tips" />;
      case 'history':
        return <History key="history" />;
      case 'learn':
        return <Learn key="learn" />;
      default:
        return <Home key="home" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-light text-text-dark transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <EcoProvider>
      <MainAppContent />
    </EcoProvider>
  );
}
