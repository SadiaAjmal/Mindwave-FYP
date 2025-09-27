import React from "react";
import { FaHandPointUp } from "react-icons/fa";
import { GiHandOk } from "react-icons/gi";
import { IoIosThumbsUp } from "react-icons/io";
import { PiHandPeaceFill } from "react-icons/pi";
import { FaHandBackFist } from "react-icons/fa6";

const HandSystemUseCase = () => {
  const useCaseData = [
    {
      id: 1,
      icon: FaHandPointUp,
      functionality: "Cursor Movement",
      action:
        "Index finger extended (other fingers down) controls mouse cursor position",
    },
    {
      id: 2,
      icon: GiHandOk,

      functionality: "Left Click",
      action: "Thumb and index finger touching single left mouse click",
    },
    {
      id: 3,
      icon: GiHandOk,
      functionality: "Right Click",
      action: "Thumb and middle finger touching right mouse click",
    },
    {
      id: 4,
      icon: IoIosThumbsUp,
      functionality: "Scrolling",
      action:
        "Thumbs up (only thumb extended) Scroll up and Thumbs down (only thumb extended) Scroll down",
    },
    {
      id: 5,
      icon: PiHandPeaceFill,
      functionality: "Volume Up",
      action: " Peace sign (index+middle up) for increasing Volume",
    },
    {
      id: 6,
      icon: FaHandBackFist,
      functionality: "Volume Down",
      action: "Fist for decreasing volume",
    },
  ];

  return (
    <div className=" w-full flex items-center justify-center p-6">
      <div className="w-full  bg-white bg-opacity-10 border-[px] border-white border-opacity-30 backdrop-blur-sm rounded-2xl px-10 py-20 shadow-lg">
        <h1 className="text-3xl text-center font-semibold text-white mb-10">
          Hand Gesture Command List
        </h1>

        <p className="text-center px-40 pb-10 tracking-wide">
          {" "}
          Learn how to control your computer using voice commands. This
          comprehensive guide shows all the gestures supported by our Voice
          assistant.
        </p>

        <div className="grid grid-flow-col grid-rows-1 md:grid-rows-2 gap-6">
          {useCaseData.map((data) => (
            <div
              className=" border-[1px] border-white border-opacity-30 bg-white bg-opacity-10 rounded-xl p-6 shadow-md"
              key={data.id}
            >
              <div className="flex items-start gap-3">
                <div className=" w-5 h-5">
                  <data.icon className=" text-white text-xl mt-1" />
                </div>

                <div>
                  <h3 className="text-xl font-medium text-white mb-2">
                    {data.functionality}
                  </h3>
                  <p className="text-emerald-50/80">{data.action}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HandSystemUseCase;
