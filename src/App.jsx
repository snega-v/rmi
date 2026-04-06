import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Header from "./components/Common/Header";
import Model from "./pages/Model/Model";
import Footer from "./components/Common/Footer";

// Sample Pages
// const Home = () => <h1 className="text-white p-10">Home</h1>;
// const About = () => <h1 className="text-white p-10">About</h1>;
// const Models = () => <h1 className="text-white p-10">Models</h1>;
// const Contact = () => <h1 className="text-white p-10">Contact</h1>;

const App = () => {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/models" element={<Model />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
};

export default App;