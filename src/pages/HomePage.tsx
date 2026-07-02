import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroEntrance from '../components/HeroEntrance';
import Hero from '../components/Hero';
import HeritageSection from '../components/HeritageSection';
import ProcessSection from '../components/ProcessSection';
import CollectionSection from '../components/CollectionSection';
import PressSection from '../components/PressSection';
import VisitSection from '../components/VisitSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  const [entranceDone, setEntranceDone] = useState(
    () => sessionStorage.getItem('tn_entrance_done') === '1'
  );
  const location = useLocation();

  useEffect(() => {
    if (entranceDone) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      sessionStorage.setItem('tn_entrance_done', '1');
    }
  }, [entranceDone]);

  useEffect(() => {
    if (!entranceDone) return;
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash, entranceDone]);

  return (
    <>
      {!entranceDone && <HeroEntrance onComplete={() => setEntranceDone(true)} />}
      <main>
        <Hero />
        <HeritageSection />
        <ProcessSection />
        <CollectionSection />
        <PressSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
