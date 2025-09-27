import React from "react";
import eyeTracking from "../assets/eyeTracking.jpg";

const EyeTrackingSystem = () => {
  const data = [
    {
      number: 1,
      title: "Position Your Camera",
      description: "Make sure your webcam is placed at eye level and in a well-lit environment",
    },
    {
      number: 2,
      title: "Calibrate the System",
      description: "Follow the on-screen instructions to accurately calibrate eye tracking",
    },
    {
      number: 3,
      title: "Start Tracking",
      description: "Use your eye movements to control the on-screen cursor.",
    },
  ];

  return (
    <div className="mt-20">
      {/* about us heading */}

      <div className="heading text-center">
        <h1 className="text-3xl font-semibold text-white">
          Eye Tracking System
        </h1>
      </div>

      {/* about us hero section */}

      <div className="flex items-start justify-between w-full py-16 gap-20">
        {/* Text  container - project overview etc left side*/}

        <div className="text-container w-1/2 space-y-10 tracking-wider">
          <h2 className="text-white font-semibold text-xl">Getting Started with Eye Tracking</h2>

          <div className="space-y-8">
            {data.map((item) => (
              <div key={item.number} className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4">
                  <span className="text-white font-medium">{item.number}</span>
                </div>
                <div>
                  <h2 className="text-white text-lg tracking-wider mb-1">
                    {item.title}
                  </h2>
                  <p className="text-[#B8D0CA]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/*  buttons  */}
        </div>

        {/* image container on the right side */}

        <div className="image-container w-1/2 rounded-3xl shadow-[0_0_30px_5px_rgba(204,246,244,0.5)] overflow-hidden">
          <img
            src={eyeTracking}
            alt="Eye Tracking image"
            className="mix-blend-overlay"
          />
        </div>
      </div>
    </div>
  );
};

export default EyeTrackingSystem;
