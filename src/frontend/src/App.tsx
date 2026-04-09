import { ControlPanel } from "./components/ControlPanel";
import { Footer } from "./components/Footer";
import { KioskPanel } from "./components/KioskPanel";
import { TopBar } from "./components/TopBar";
import { useKioskSession } from "./hooks/useKioskSession";

export default function App() {
  const session = useKioskSession();

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{
        background: "oklch(0.108 0.038 156)",
        fontFamily: "var(--font-body)",
      }}
    >
      <TopBar />

      {/* Two-column main layout */}
      <main className="flex flex-1 overflow-hidden" style={{ minHeight: 0 }}>
        {/* Left — sticky kiosk simulation */}
        <aside
          className="hidden lg:flex flex-col w-80 xl:w-96 shrink-0 overflow-y-auto border-r border-border"
          style={{ background: "oklch(0.135 0.044 156)" }}
        >
          <KioskPanel session={session} />
        </aside>

        {/* Right — interactive control panel */}
        <section className="flex-1 overflow-y-auto">
          <ControlPanel session={session} />
        </section>
      </main>

      {/* Mobile kiosk strip (below control panel on small screens) */}
      <div
        className="lg:hidden border-t border-border"
        style={{ background: "oklch(0.135 0.044 156)" }}
      >
        <KioskPanel session={session} />
      </div>

      <Footer />
    </div>
  );
}
