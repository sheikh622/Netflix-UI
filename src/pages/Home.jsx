import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Row from '../components/Row';
import FeatureSection from '../components/FeatureSection';
import Footer from '../components/Footer';
import { mockMovies } from '../data';

const Home = () => {
  return (
    <div className="bg-[#141414] min-h-screen">
      <Navbar />
      <Hero />
      <div className="-mt-16 md:-mt-32 relative z-30 pb-12">
        <Row title="Trending Now" movies={mockMovies} />
        <Row title="TV Shows" movies={mockMovies.slice().reverse()} />
        <Row title="Action Movies" movies={mockMovies.slice(1, 6)} />
        <Row title="Comedies" movies={mockMovies.slice(3, 7)} />
      </div>
      <FeatureSection />
      <Footer />
    </div>
  );
};

export default Home;
