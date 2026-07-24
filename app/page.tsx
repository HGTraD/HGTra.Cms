import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatusCard from "../components/StatusCard";
import ActionButtons from "../components/ActionButtons";
import Information from "@/components/Information";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen">
      <Navbar />
      <Hero />
      <StatusCard />
      <ActionButtons />
      <Information />
      <Footer />
    </main>
  );
}