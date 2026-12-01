import { Suspense, lazy } from "react";
import Hero from "../components/Hero";
import HomeShowcase from "../components/HomeShowcase";

const Categories = lazy(() => import("../components/Categories"));
const Featured = lazy(() => import("../components/Featured"));
const Stories = lazy(() => import("../components/Stories"));
const About = lazy(() => import("../components/About"));

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeShowcase />
      <Suspense fallback={null}>
        <Categories />
        <Featured />
        <Stories />
        <About />
      </Suspense>
    </>
  );
}
