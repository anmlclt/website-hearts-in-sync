import Hero from '../components/Hero';
import Features from '../components/Features';
import UserFlow from '../components/UserFlow';
import Footer from '../components/Footer';
import HamburgerMenu from '../components/HamburgerMenu';

export default function Home() {
  return (
    <>
      <HamburgerMenu />
      <Hero />
      <Features />
      <UserFlow />
      <Footer />
    </>
  );
}

