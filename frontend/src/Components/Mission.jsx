import React from "react";
import{ Link , NavLink} from "react-router-dom"
import mission from "../assets/mission.jpg"
import { GoArrowUpRight } from "react-icons/go";


const Mission = () => {
  return (
    <div className="flex items-start justify-between w-full py-20 gap-20">
   

   {/* image container on the left side */}

      <div className="image-container w-1/2 rounded-3xl shadow-[0_0_30px_5px_rgba(204,246,244,0.5)] overflow-hidden">
        <img
          src={mission}
          alt="Mission image"
          className="  mix-blend-overlay"
        />
      </div>


      {/* Text  container - Mission etc right side*/}

      <div className="text-container w-1/2 space-y-10 tracking-wider">
        <h1 className="text-white text-5xl">Mission</h1>
        <h2 className="text-white text-4xl">
          Empowering Users
        </h2>
        <p>
         At Mind Wave, our mission is to empower individuals to control technology intuitively with hand gestures, voice commands, and eye movements, breaking down barriers and unlocking new possibilities. We aim to revolutionize human-computer interaction, enhancing the computing experience and improving quality of life for users, particularly those with disabilities or limitations.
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


    </div>
  );
};

export default Mission;
