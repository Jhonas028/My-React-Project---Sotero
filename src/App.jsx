import { useState } from "react";

import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import GIT from "./components/GIT";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <GIT />
      <Footer />
    </>
  );
}

export default App;
