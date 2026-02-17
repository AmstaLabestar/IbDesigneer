import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { MobileNavbar } from "./MobileNavbar";
import { MobileBottomNav } from "./MobileBottomNav";
import { Footer } from "./Footer";
import { MobileFooter } from "./MobileFooter";
import { DesktopFooter } from "./DesktopFooter";
import { CustomCursor } from "../CustomCursor";
import { ScrollProgress } from "../ScrollProgress";
import { ScrollToTop } from "../ScrollToTop";
import { BackToTop } from "../BackToTop";
import { LoadingScreen } from "../LoadingScreen";
import { WhatsAppFloatingButton } from "../ui/WhatsAppFloatingButton";

export function Root() {
  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)]">
        <CustomCursor />
        <ScrollProgress />
        <ScrollToTop />
        <BackToTop />
        <Navigation />
        <MobileNavbar />
        <main className="pb-28 md:pb-0">
          <Outlet />
        </main>
        <div className="hidden md:block lg:hidden">
          <Footer />
        </div>
        <DesktopFooter />
        <MobileFooter />
        <MobileBottomNav />
        <WhatsAppFloatingButton />
      </div>
    </>
  );
}

