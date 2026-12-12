import Navbar from "../Components/Navbar";
import RankedContestants from "../Components/RankedContestants";
import Footer from "../Components/Footer";
import HeroSection from "../Components/HeroSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <RankedContestants />
      </main>
      <Footer />
    </>
  );
}
