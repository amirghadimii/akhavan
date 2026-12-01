import { Suspense, lazy } from "react";
import Hero from "../components/Hero";
import HomeShowcase from "../components/HomeShowcase";

const Featured = lazy(() => import("../components/Featured"));
const About = lazy(() => import("../components/About"));

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeShowcase />
      <Suspense fallback={null}>
        <Featured />
        <About />
      </Suspense>
    </>
  );
}
