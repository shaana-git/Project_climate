import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import RiyaIntro from './components/RiyaIntro/RiyaIntro.jsx';
import RealmBook from './components/RealmBook/RealmBook.jsx';
import VideoSection from './components/VideoSection/VideoSection.jsx';
import Mission from './components/Mission/Mission.jsx';
import BackToTop from './components/common/BackToTop/BackToTop.jsx';
import Footer from './components/Footer/Footer.jsx';

/**
 * App composes the single-page homepage.
 * Section order mirrors clidemy.com:
 * hero → meet Riya → realms storybook → Shorts Universe → mission → footer.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RiyaIntro />
        <RealmBook />
        <VideoSection />
        <Mission />
      </main>
      <BackToTop />
      <Footer />
    </>
  );
}
