import React from "react";
import { NavLink } from "react-router-dom";
import { MdRemoveRedEye } from "react-icons/md";
import { PiHandTapFill } from "react-icons/pi";
import { BiSolidUserVoice } from "react-icons/bi";
import { GiCheckMark } from "react-icons/gi";

const FeatureMain = () => {
  const data = [
    {
      id: 1,
      icon: MdRemoveRedEye,
      title: "Control your Computer with Just your Eyes",
      description:
        "Control your mouse cursor with just your eyes. Navigate, click, and scroll with precision using our eye-tracking technology.",
      features: [
        "Calibrate eye tracking System",
        "Look at the desired location on screen",
        "Use eye winkle to click",
        "Perform left single , double , right click",
      ],
    },
    {
      id: 2,
      icon: PiHandTapFill,
      title: "Control your Computer with just your Hand Wave",
      description:
        "Control your mouse cursor with just your eyes. Navigate, click, and scroll with precision using our eye-tracking technology.",
      features: [
        "Cursor control with hand movement",
        "Hand gestures to perform clicks",
        "Control system brightness and volume",
        "Scrolling with hand gesture",
      ],
    },
    {
      id: 3,
      icon: BiSolidUserVoice,
      title: "Control your computer with just your Voice",
      description:
        "Take control of your mouse with voice commands. Launch apps, navigate, and click with ease using our voice-controlled mouse.",

      features: [
        "Give commands to perform taks",
        'Voice Search (e.g "Open Google")',
        'Voice Navigation (e.g. "Go to Google")',
        "Task automation with voice commands",
      ],
    },
  ];

  return (
    <div>
      {/* Our Feature heading */}

      <div className="heading text-center">
        <h1 className="text-5xl font-emibold text-white">Project Features</h1>
      </div>
      <div className="  grid  gap-10 lg:grid-cols-3 py-16 place-content-center text-slate-100">
        {data.map((data) => (
          <div
            className=" bg-white bg-opacity-20 text-white py-5 px-3 space-y-3 rounded-lg text-center flex flex-col items-center "
            key={data.id}
          >
            <div className=" grid place-content-center w-14 h-14 rounded-full border-[2px] border-white items-center justify-center">
              <data.icon className=" text-4xl" />
            </div>
            <h2 className=" text-xl font-semibold tracking-wide">
              {data.title}
            </h2>
            <p className=" tracking-wider">{data.description}</p>

            {/* Feature list with tick marks */}
            <ul className="w-full space-y-2 mt-2">
              {data.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start tracking-wider text-left"
                >
                  <GiCheckMark className=" mt-0.5 mr-2 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

<div className="w-full">

            <NavLink to="/">
              <button className=" bg-custom-bg text-gray-800 w-full py-2 rounded-full text-sm tracking-wide  hover:scale-y-110 font-semibold">
                {" "}
                Try it now
              </button>
            </NavLink>
</div>


            <div className="w-full">
              <NavLink to="/learnMore">
                <button className=" bg-white text-gray-800 w-full py-2 rounded-full text-sm tracking-wide  hover:scale-y-110 font-semibold">
                  Learn More
                </button>
              </NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureMain;
