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
import GuideLinks from "@/components/friday/GuideLinks";

export default function Landing() {
  return (
    <div data-testid="landing-page">
      <Hero />
      <TrustStrip />
      <Problem />
      <IntroFriday />
      <Capabilities />
      <GuideLinks />
      <Environments />
      <Ecosystem />
      <AuditDashboard />
      <UseCases />
      <BuiltToday />
      <Waitlist />
    </div>
  );
}
