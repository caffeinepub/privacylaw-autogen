import { Navigation } from "@/components/Navigation";
import { Toaster } from "@/components/ui/sonner";
import { InternetIdentityProvider } from "@/hooks/useInternetIdentity";
import { DashboardPage } from "@/pages/DashboardPage";
import { GeneratorPage } from "@/pages/GeneratorPage";
import { InspectorPage } from "@/pages/InspectorPage";
import { LandingPage } from "@/pages/LandingPage";
import { ThemeProvider } from "next-themes";
import { useState } from "react";

type Page = "landing" | "generator" | "dashboard" | "inspector";

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      {currentPage === "landing" && (
        <LandingPage
          onGetStarted={() => handleNavigate("generator")}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === "generator" && (
        <GeneratorPage onNavigate={handleNavigate} />
      )}
      {currentPage === "dashboard" && (
        <DashboardPage onNavigate={handleNavigate} />
      )}
      {currentPage === "inspector" && (
        <InspectorPage onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <InternetIdentityProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <AppContent />
        <Toaster richColors position="top-right" />
      </ThemeProvider>
    </InternetIdentityProvider>
  );
}
