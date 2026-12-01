import Hero from "../components/Hero";
import HomeShowcase from "../components/HomeShowcase";
import Categories from "../components/Categories";
import Featured from "../components/Featured";
import Stories from "../components/Stories";
import About from "../components/About";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeShowcase />
      <Categories />
      <Featured />
      <Stories />
      <About />
    </>
  );
}
