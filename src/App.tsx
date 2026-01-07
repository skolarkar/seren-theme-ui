import React from "react";
import NavBar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Accommodation from "./components/accommodation/Accommodation";
import Dining from "./components/dining/Dining";
import Gallery from "./components/gallery/Gallery";
import About from "./components/about/About";
// import Contact from "./components/Contact/Contact";
// import Footer from "./components/Footer/Footer";
import "./App.css";

const App: React.FC = () => {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Accommodation />
        <Dining />
        <Gallery />
        <About />
        {/* <Contact /> */}
      </main>
      {/* <Footer /> */}
    </>
  );
};

export default App;
