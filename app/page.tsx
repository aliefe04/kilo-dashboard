import { DashboardPage } from "@/components/dashboard-page";
import { getKiloSnapshot } from "@/lib/kilo-snapshot";
import { createDashboardPageView } from "@/lib/model-view";

const DASHBOARD_LOAD_ERROR =
  "Generated model data is temporarily unavailable. The dashboard is showing a safe fallback state.";

export default function HomePage() {
  try {
    const response = getKiloSnapshot();

    if (!response) {
      throw new Error("Kilo snapshot is unavailable.");
    }

    const view = createDashboardPageView(response);

    return <DashboardPage view={view} />;
  } catch {
    const view = createDashboardPageView(null, DASHBOARD_LOAD_ERROR);

    return <DashboardPage view={view} />;
  }
}
