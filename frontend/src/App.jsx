import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Features from "./Pages/Features";
import LearnMore from "./Pages/LearnMore";
import Footer from "./Components/Footer";
import CopyrightNotice from "./Components/CopyrightNotice";
import Newsletter from "./Components/Newsletter";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className=" bg-gradient-to-br from-[#00150F] via-[#015b46] to-[#00C5A6]">
      <Toaster />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/learnMore" element={<LearnMore />} />
      </Routes>

      <Newsletter />
      <Footer />
      <CopyrightNotice />
    </div>
  );
}

export default App;
