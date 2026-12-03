import { Route, Routes } from "react-router-dom";

import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import RouteGuard from "@/Components/RouteGuard";
import Home from "@/Components/Home";
import ProjectDetail from "@/Components/Projects/ProjectDetail";
import ShimmerCaseStudy from "@/Components/Projects/ShimmerCaseStudy";
import WorkSamples from "@/Components/Projects/WorkSamples";
import NotFound from "@/Components/NotFound";
import BackgroundFX from "@/Components/Background/BackgroundFX";

/**
 * Central application component.
 *
 * As required by the brief, every component is wired up from this single
 * App.tsx. It renders the persistent chrome (Navbar + Footer) around a set of
 * routes. Routes are wrapped in <RouteGuard> so access can be gated later; the
 * public site is open by default.
 *
 * BackgroundFX sits fixed at z-0 behind everything; the chrome + routes wrap
 * in a relative z-10 layer so they always paint on top of it.
 */
export default function App() {
  return (
    <>
      <BackgroundFX />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <RouteGuard canActivate>
                  <Home />
                </RouteGuard>
              }
            />
            {/*
              Private, unlisted: never linked from the navbar or the Projects
              grid (those are driven by projects.json; this page deliberately
              isn't in it), and not in any sitemap. React Router ranks this
              exact static path above the dynamic "/projects/:slug" below
              regardless of declaration order, so it can never collide with a
              public project slug. Reachable only by whoever has this exact
              URL — share it directly, never post it publicly.
            */}
            <Route
              path="/projects/shimmer-rblfaxxo"
              element={
                <RouteGuard canActivate>
                  <ShimmerCaseStudy />
                </RouteGuard>
              }
            />
            {/* Private, unlisted work samples (ticketing + TelHab); share URL directly. */}
            <Route
              path="/projects/samples-070b80f3"
              element={
                <RouteGuard canActivate>
                  <WorkSamples />
                </RouteGuard>
              }
            />
            <Route
              path="/projects/:slug"
              element={
                <RouteGuard canActivate>
                  <ProjectDetail />
                </RouteGuard>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </>
  );
}
