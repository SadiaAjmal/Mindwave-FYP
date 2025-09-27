import React,{useRef} from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-scroll";
import { GoArrowUpRight } from "react-icons/go";
import logo from "../assets/logo.jpg";

const Navbar = () => {

  const scrollAnimationRef = useRef(null);
  const navbarRef = useRef(null);

  // Generic smooth scroll function
  const smoothScrollTo = (targetPosition, duration = 1000) => {
    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
    }

    const start = window.pageYOffset;
    const startTime = performance.now();
    const distance = targetPosition - start;

    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Cubic ease-out function
      const ease = progress => progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      
      window.scrollTo(0, start + distance * ease(progress));
      
      if (progress < 1) {
        scrollAnimationRef.current = requestAnimationFrame(animateScroll);
      } else {
        scrollAnimationRef.current = null;
      }
    };

    scrollAnimationRef.current = requestAnimationFrame(animateScroll);
  };

  const handleLogoClick = () => {
    smoothScrollTo(0, 2000);
  };

  const handleGetStartedClick = () => {
    const targetElement = document.getElementById("get-started");
    if (!targetElement) return;
    
    const navbarHeight = navbarRef.current?.offsetHeight || 80;
    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
    
    smoothScrollTo(targetPosition, 1000);
  };
  return (
    <div className=" px-20 fixed w-full py-2  text-white bg-transparent z-10 backdrop-blur-xl">
      <nav className="  flex items-center justify-between">
             <div className="logo w-[12%] flex items-center">
               <button
                 onClick={handleLogoClick}
                 className="bg-transparent border-none p-0 cursor-pointer focus:outline-none"
                aria-label="Scroll to top">
                 <img className="w-16 h-16 rounded-full" src={logo} alt="logo" />
               </button>
             </div>

        <div className="list-items ">
          <ul className=" flex items-center justify-between gap-1">
            <NavLink
              style={({ isActive }) => ({
                backgroundColor: isActive ? "white" : "",
                color: isActive ? "black" : " ",
                borderRadius: isActive ? "9999px" : "",
              })}
              to="/"
            >
              {" "}
              <li className=" w-[9vw] text-center bg-white bg-opacity-20 px-5 py-2 rounded-full cursor-pointer hover:bg-opacity-40">
                {" "}
                Home
              </li>
            </NavLink>

            <NavLink
              style={({ isActive }) => ({
                background: isActive ? "white" : "",
                color: isActive ? "black" : " ",
                borderRadius: isActive ? "9999px" : "",
              })}
              to="/about"
            >
              {" "}
              <li className=" w-[9vw] text-center bg-white bg-opacity-20 px-5 py-2 rounded-full cursor-pointer hover:bg-opacity-40">
                {" "}
                About
              </li>
            </NavLink>

            <NavLink
              style={({ isActive }) => ({
                backgroundColor: isActive ? "white" : "",
                color: isActive ? "black" : " ",
                borderRadius: isActive ? "9999px" : "",
              })}
              to="/features"
            >
              {" "}
              <li className=" w-[9vw] text-center bg-white bg-opacity-20 px-5 py-2 rounded-full cursor-pointer hover:bg-opacity-40">
                {" "}
                Features
              </li>
            </NavLink>
          </ul>
        </div>
       
<div className="get-started w-[15%]">
          <div 
            onClick={handleGetStartedClick}
            className="text-gray-800 bg-custom-bg font-semibold hover:scale-y-110 px-5 py-2 rounded-full flex items-center justify-center gap-3 cursor-pointer"
          >
            <button className="text-md">Get Started</button>
            <div className="bg-white p-1 rounded-full text-xl">
              <GoArrowUpRight />
            </div>
          </div>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;
