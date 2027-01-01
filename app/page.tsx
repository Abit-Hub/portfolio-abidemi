import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Hero from "../components/sections/Hero";
import Speaking from "../components/sections/Speaking";
import Work from "../components/sections/Work";
import Writing from "../components/sections/Writing";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Work />
        <Speaking />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
