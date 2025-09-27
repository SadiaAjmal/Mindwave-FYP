import React from "react";
import { PiCursorFill } from "react-icons/pi";
import { BiSolidHide } from "react-icons/bi";
import { GiClick } from "react-icons/gi";
import { BiSolidShow } from "react-icons/bi";

const EyeTrackingUseCase = () => {
  const useCaseData = [
    {
      id: 1,
icon:PiCursorFill,
      functionality: "Cursor Movement",
      eyeAction: "Move your eyes to look around the screen",
    },
    {
      id: 2,
icon:BiSolidShow,

      functionality: "Single Click (Left Wink)",
      eyeAction: "Briefly close your LEFT eye while keeping right eye open",
    },
    {
      id: 3,
icon:GiClick,
      functionality: "Right Click (Right Wink)",
      eyeAction: "Briefly close your RIGHT eye while keeping left eye open",
    },
    {
      id: 4,
icon:BiSolidHide,
      functionality: "Double Click (Double Right Wink)",
      eyeAction: "Two quick right winks within 0.7 seconds",
    },
  ];

  return (
    <div className=" w-full flex items-center justify-center p-6">
      <div className="w-full  bg-white bg-opacity-10 border-[px] border-white border-opacity-30 backdrop-blur-sm rounded-2xl px-10 py-20 shadow-lg">
        <h1 className="text-3xl font-semibold text-white mb-10 text-center">
          Eye Tracking Actions
        </h1>

<p className='text-center px-40 pb-10 tracking-wide'> Learn how to control your computer using eyes. This comprehensive guide shows all the gestures supported by our eye tracking system.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {useCaseData.map((data) => (
          <div className=" border-[1px] border-white border-opacity-30 bg-white bg-opacity-10 rounded-xl p-6 shadow-md" key={data.id}>
            <div className="flex items-start gap-3">
              
               <div className=" w-5 h-5">
                  <data.icon className=" text-white text-xl mt-1" />
                </div>

              <div>
                <h3 className="text-lg tracking-wide font-medium text-white mb-2">
                  {data.functionality}
                </h3>
                <p className="text-emerald-50/80">
                  {data.eyeAction}
                </p>
              </div>
            </div>
          </div>
          ))}


        </div>
      </div>
    </div>
  );
};

export default EyeTrackingUseCase;
