import Hero from "./Hero";
import FestivalCollection from "./FestivalCollection";
import Categories from "./Categories";
import About from "./About";
import Testimonials from "./Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <FestivalCollection />
      <Categories />
      <About />
      <Testimonials />
    </>
  );
}