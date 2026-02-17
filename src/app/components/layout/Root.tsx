import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { CustomCursor } from "../CustomCursor";
import { ScrollProgress } from "../ScrollProgress";
import { ScrollToTop } from "../ScrollToTop";
import { BackToTop } from "../BackToTop";
import { LoadingScreen } from "../LoadingScreen";

export function Root() {
  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen bg-[#0F172A] text-[#F1F5F9]">
        <CustomCursor />
        <ScrollProgress />
        <ScrollToTop />
        <BackToTop />
        <Navigation />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}