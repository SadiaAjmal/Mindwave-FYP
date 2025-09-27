import React from "react";
import { MdRemoveRedEye } from "react-icons/md";
import { PiHandTapFill } from "react-icons/pi";
import { BiSolidUserVoice } from "react-icons/bi";

const Introduction = () => {
  const data = [
    {
      id: 1,
      icon: MdRemoveRedEye,
      title: "Eye Tracking",
      description: "Control your computer using eye movements and blinks",
    },
    {
      id: 2,
      icon: PiHandTapFill,
      title: "Hand Gestures",
      description: "Navigate and interact using simple hand movements",
    },
    {
      id: 3,
      icon: BiSolidUserVoice,
      title: "Voice Control",
      description: "Command your device using natural speech",
    },
  ];

  return (
    <div className="pt-20 flex flex-col items-center justify-center">
      <div className=" w-3/4 text-center space-y-5">
        <h1 className="text-5xl text-white">
          Intoduction to <span className="text-custom-bg">MindWave</span>
        </h1>
        <div className="">
          <p className="text-justify">
            MindWave revolutionizes how humans interact with technology. As an
            innovative, AI-driven system, it transcends traditional
            keyboard-and-mouse limitations by harnessing computer vision,
            machine learning, and natural language processing. Users control
            devices intuitively through hand gestures, voice commands, and eye
            movements—making technology accessible to everyone, including those
            with physical challenges. Our fully integrated web application
            provides a seamless interface to manage, customize, and demo these
            advanced interaction modes in real time. MindWave isn’t just an
            interface; it’s a smarter, more inclusive future of human-computer
            interaction. Experience the freedom of intuitive control today.
          </p>
        </div>

        {/*   Crads  */}

        <div className="  grid  gap-10 lg:grid-cols-3 place-content-center">
          {data.map((data) => (
            <div
              className=" bg-opacity-20 text-white p-5 space-y-3 rounded-lg text-center flex flex-col items-center "
              key={data.id}
            >
              <div className=" bg-white bg-opacity-20 grid place-content-center w-14 h-14 rounded-full items-center justify-center">
                <data.icon className=" text-4xl" />
              </div>
              <h2 className=" text-xl font-semibold tracking-wide">
                {data.title}
              </h2>
              <p className=" text-slate-200 tracking-wider">
                {data.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Introduction;
