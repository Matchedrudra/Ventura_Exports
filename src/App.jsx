import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import HowWeWork from "./components/HowWeWork";
import Markets from "./components/Markets";
import Quality from "./components/Quality";
import Quote from "./components/Quote";
import Footer from "./components/Footer";

function App() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#0d0e0d] text-white"
    >
      <Navbar />

      <main>
        {/* 01 — Hero */}
        <Hero />

        {/* 02 — About */}
        <About />

        {/* 03 — Products */}
        <Products />

        {/* 04 — Sourcing / How We Work */}
        <HowWeWork />

        {/* 05 — Markets */}
        <Markets />

        {/* 06 — Quality */}
        <Quality />

        {/* 07 — Quote / Contact */}
        <Quote />
      </main>

      <Footer />
    </div>
  );
}

export default App;