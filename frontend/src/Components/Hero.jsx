import React from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-scroll";
import hero_img from "../assets/hero.png";
import { GoArrowUpRight } from "react-icons/go";

const Hero = () => {
  return (
    <div className="hero h-screen px-20 py-5 pt-[12%] flex items-center justify-between">
      <div className="text-sec w-[45%] space-y-3 ">
        <h1 className=" text-[4vw] tracking-wide leading-normal">
          <span className=" text-custom-bg">Navigate Your Computer </span> with a Glance, Gesture, or Word
        </h1>
        <p className=" tracking-widest">
          Why touch a screen when you can control it effortlessly? Our AI-driven system responds to your eyes, hands, and voice—making interaction faster, smarter, and more intuitive.
        </p>

        <div className="buttons flex flex-row gap-2 py-5">
          <Link to="try-now" smooth={true} offset={-150} duaration={300}>
            
              <button className=" hover:bg-custom-bg px-5 h-10 hover:text-gray-900 rounded-full flex items-center justify-center gap-3 bg-transparent hover:border-custom-bg duration-200 border-[1px] border-white text-white  text-sm font-semibold tracking-widest">
                Try it Now{" "}
                <GoArrowUpRight className="bg-white p-1 text-gray-900 rounded-full h-6 w-6 " />
              </button>
          
          </Link>

          <NavLink to="/learnMore">
            <button className="px-5 h-10 rounded-full border-[1px] border-white hover:text-gray-800 hover:bg-custom-bg hover:border-custom-bg duration-200 text-sm font-semibold text-white tracking-widest">
              Learn More
            </button>
          </NavLink>
        </div>
      </div>

      <div className="img-section  justify-center">
        <img className=" h-[90vh] " src={hero_img} alt="" />
      </div>
    </div>
  );
};

export default Hero;
