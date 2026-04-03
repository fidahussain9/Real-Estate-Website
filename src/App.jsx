import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Properties from './components/Properties';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Properties />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;