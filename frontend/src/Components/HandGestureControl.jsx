import React from 'react'
import hand from "../assets/hand.jpg"

const HandGestureControl = () => {

  const data = [
    {
      number: 1,
      title: "Position Your Hand",
      description: " Place your hand in view of the camera, ensuring it's visible within the camera window.",
    },
    {
      number: 2,
      title: "Learn Gestures",
      description: "Familiarize yourself with the available hand gestures and their corresponding actions (e.g., scroll, brightness control).",
    },
    {
      number: 3,
      title: "Start Controlling",
      description: " Use the specified gestures to control your system, and see the results in real-time.",
    },
  ];

  return (
        <div className="mt-24">
          {/* about us heading */}
    
          <div className="heading text-center">
            <h1 className="text-3xl font-semibold text-white">
              Hand Gesture Control
            </h1>
          </div>



    
          {/* about us hero section */}
    
          <div className="flex items-start justify-between w-full py-16 gap-20">


            {/* image container on the right side */}
    
            <div className="image-container w-1/2 h-96 rounded-3xl shadow-[0_0_30px_5px_rgba(204,246,244,0.5)] overflow-hidden">
              <img
                src={hand}
                alt="Hand Tracking image"
                className="mix-blend-overlay object-center w-full h-96"
              />
            </div>


            {/* Text  container - project overview etc left side*/}
    
            <div className="text-container w-1/2 space-y-6 tracking-wider">
              <h2 className="text-white text-xl font-semibold">SetUp Instructions</h2>
    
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
    

          </div>
        </div>
  )
}

export default HandGestureControl
