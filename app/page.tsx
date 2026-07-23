import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatusCard from "../components/StatusCard";
import ActionButtons from "../components/ActionButtons";
import Information from "@/components/Information";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-pink-50">
      <Navbar />
      <Hero />
      <StatusCard />
      <ActionButtons />
      <Information />
      <Footer />
    </main>
  );
}