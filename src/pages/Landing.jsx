import Nav from "@/components/friday/Nav";
import Hero from "@/components/friday/Hero";
import TrustStrip from "@/components/friday/TrustStrip";
import Problem from "@/components/friday/Problem";
import IntroFriday from "@/components/friday/IntroFriday";
import Capabilities from "@/components/friday/Capabilities";
import Environments from "@/components/friday/Environments";
import Ecosystem from "@/components/friday/Ecosystem";
import AuditDashboard from "@/components/friday/AuditDashboard";
import UseCases from "@/components/friday/UseCases";
import BuiltToday from "@/components/friday/BuiltToday";
import Waitlist from "@/components/friday/Waitlist";
import Footer from "@/components/friday/Footer";

export default function Landing() {
  return (
    <div data-testid="landing-page" className="relative min-h-screen bg-[#030305] text-white noise">
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Problem />
        <IntroFriday />
        <Capabilities />
        <Environments />
        <Ecosystem />
        <AuditDashboard />
        <UseCases />
        <BuiltToday />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
