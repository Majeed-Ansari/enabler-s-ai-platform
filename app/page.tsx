import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import EcosystemSection from "@/components/ecosystem/EcosystemSection";
import Footer from "@/components/footer/Footer";
import GlobalMap from "@/components/map/GlobalMap";
import AIChatbot from "@/components/ai/AIChatbot";
import ComplianceNavigator from "@/components/ai/ComplianceNavigator";
import ConsultationForm from "@/components/forms/ConsultationForm";
import LeadershipSection from "@/components/leadership/LeadershipSection";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />
      <Hero />
      <EcosystemSection />
      <GlobalMap />
      <LeadershipSection />
      <ConsultationForm />
      <ComplianceNavigator />
      <AIChatbot />
      <div className="fixed bottom-6 right-6 z-50">

        <button className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-orange-500 shadow-[0_0_50px_rgba(168,85,247,0.6)] flex items-center justify-center text-2xl hover:scale-110 transition duration-300">
    ✦
        </button>

      </div>
      <Footer />
    </main>
  );
}