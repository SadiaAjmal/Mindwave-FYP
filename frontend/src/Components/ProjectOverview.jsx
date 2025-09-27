import React from "react";
import { Link, NavLink } from "react-router-dom";
import { GoArrowUpRight } from "react-icons/go";

import projectOverview from "../assets/projectOverview.jpg";

const ProjectOverview = () => {
  return (
    <div className="">
      {/* about us heading */}

      <div className="heading text-center">
        <h1 className="text-5xl font-emibold text-white">About Us</h1>
      </div>

      {/* about us hero section */}

      <div className="flex items-start justify-between w-full py-16 gap-20">
        {/* Text  container - project overview etc left side*/}

        <div className="text-container w-1/2 space-y-10 tracking-wider">
          <h1 className="text-white text-5xl">Project Overview</h1>
          <h2 className="text-white text-4xl">
            Revolutionaizing computer Interaction
          </h2>
          <p>
            Mind Wave aims to create an innovative, accessible, and
            user-friendly computer interaction system, leveraging computer
            vision, machine learning, and natural language processing techniques
            to empower users with new ways of interacting with technology
          </p>

          {/*  buttons  */}

          <div className="buttons flex flex-row gap-2">
            <Link to="/">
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

        {/* image container on the right side */}

        <div className="image-container w-1/2  rounded-3xl shadow-[0_0_30px_5px_rgba(204,246,244,0.5)] overflow-hidden">
          <img
            src={projectOverview}
            alt="overview image"
            className="mix-blend-overlay"
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectOverview;
