import React from 'react'
import Voice from "../assets/Voice.jpg"

const VoiceControl = () => {
  
  const data = [
    {
      number: 1,
      title: "Microphone Setup",
      description: "Ensure microphone is working and permissions are granted.",
    },
    {
      number: 2,
      title: "Click to Activate",
      description: "Click Enable Voice Assistant button to enable voice assistant.",
    },
    {
      number: 3,
      title: "Speak Commands",
      description: "Speak commands to interact with the system.",
    },
  ];

  return (
    <div className="mt-20">
      {/* about us heading */}

      <div className="heading text-center">
        <h1 className="text-3xl font-semibold text-white">
          Voice Assistant
        </h1>
      </div>

      {/* about us hero section */}

      <div className="flex items-start justify-between w-full py-16 gap-20">
        {/* Text  container - project overview etc left side*/}

        <div className="text-container w-1/2 space-y-10 tracking-wider">
          <h2 className="text-white text-xl tracking-wider font-semibold">Getting Started</h2>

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

          
        </div>

        {/* image container on the right side */}

        <div className="image-container w-1/2 h-80 rounded-3xl shadow-[0_0_30px_5px_rgba(204,246,244,0.5)] overflow-hidden">
          <img
            src={Voice}
            alt="Voice imag"
            className="mix-blend-overlay w-full h-full"
          />
        </div>
      </div>
    </div>
  );

}

export default VoiceControl
