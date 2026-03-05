import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhatMakesUsSpecial from "@/components/sections/WhatMakesUsSpecial";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Expertise from "@/components/sections/Expertise";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020817]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhatMakesUsSpecial />
        <WhyChooseUs />
        <Expertise />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
