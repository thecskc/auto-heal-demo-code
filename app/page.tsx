import StatsRow from "./components/StatsRow";
import ScenariosSection from "./components/ScenariosSection";
import PRAnalysisSection from "./components/PRAnalysisSection";
import AlertsSection from "./components/AlertsSection";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <div id="overview">
        <StatsRow />
      </div>
      <ScenariosSection />
      <PRAnalysisSection />
      <AlertsSection />
      <div className="h-10" />
    </div>
  );
}
