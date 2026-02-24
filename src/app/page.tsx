import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import Departments from "./components/Departments";
import Competitions from "./components/Competitions";
import TechStack from "./components/TechStack";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <Hero />
      <About />
      <VisionMission />
      <Departments />
      <TechStack />
      <Competitions />
      <Footer />
    </main>
  );
}
