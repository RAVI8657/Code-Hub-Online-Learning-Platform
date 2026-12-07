import React from "react";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Banner2 from "./components/Banner/Banner2";
import Footer from "./components/Footer/Footer";
import { Route, Routes } from "react-router-dom";
import Service from "./components/Routes/Service";
import Our from "./components/Routes/Our";
import Cont from "./components/Routes/Cont";
import About from "./components/Routes/About";
import Login from "./components/Login/Login";

const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<>
      <main className="overflow-x-hidden bg-white text-dark">
      <Hero />
      <Services />
      <Banner />
      <Subscribe />
      <Banner2 />
      <Footer />
    </main>
      </>}></Route>
      <Route path="/service" element={<Service/>}></Route>
      <Route path="/our" element={<Our/>}></Route>
      <Route path="/cont" element={<Cont/>}></Route>
      <Route path="/about" element={<About/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
    </Routes>
    </>
  );
};

export default App;
