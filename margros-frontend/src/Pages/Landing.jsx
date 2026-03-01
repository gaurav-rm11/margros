// src/pages/HomePage.jsx
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import Problems from '../components/home/Problems';
import Solutions from '../components/home/Solutions';
import HowItWorks from '../components/home/HowItWorks';
import FinalCTA from '../components/home/FinalCTA';
import Footer from '../components/layout/Footer';

const Landing = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Stats />
      <Problems />
      <Solutions />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Landing;
