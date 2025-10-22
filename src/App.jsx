import React from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import Daily from "./Daily";
import Slider from "./Slider";
import Cards from "./Cards";
import Ethos from "./Ethos";
import MilkyMistTV from "./MilkyTv";
import Dairy from "./Dairy";
import Footer from "./Footer";
import "./App.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";




function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Daily />
      <Slider/>
      <Cards/>
      <Ethos />
      <MilkyMistTV/>
      <Dairy/>
      <Footer />
    </>
  );
}

export default App;
