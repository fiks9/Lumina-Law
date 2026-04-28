import HeroSection from './components/landing/HeroSection.jsx';
import Header from './components/landing/Header.jsx';
import ProblemSection from './components/landing/ProblemSection.jsx';
import SolutionSection from './components/landing/SolutionSection.jsx';
import ProofSection from './components/landing/ProofSection.jsx';
import CTASection from './components/landing/CTASection.jsx';
import Footer from './components/landing/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen bg-background text-primary antialiased">
      <Header />
      <HeroSection />
      <main>
        <ProblemSection />
        <SolutionSection />
        <ProofSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
