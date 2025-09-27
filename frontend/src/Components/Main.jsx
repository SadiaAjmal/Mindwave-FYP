import React, { useState } from "react";
import toast from "react-hot-toast";
import { MdRemoveRedEye } from "react-icons/md";
import { PiHandTapFill } from "react-icons/pi";
import { BiSolidUserVoice } from "react-icons/bi";

const Main = () => {
  const data = [
    {
      id: 1,
      icon: MdRemoveRedEye,
      title: "Control your Computer with Just your Eyes",
      description:
        "Control your mouse cursor with just your eyes. Navigate, click, and scroll with precision using our eye-tracking technology.",
      startEndpoint: "/eye_control/start",
      stopEndpoint: "/eye_control/stop",
      StartBtn: "Enable Eye Tracking",
    },
    {
      id: 2,
      icon: PiHandTapFill,
      title: "Control your Computer with just your Hand Wave",
      description:
        "Control your mouse cursor with just your eyes. Navigate, click, and scroll with precision using our eye-tracking technology.",
      startEndpoint: "/hand_control/start",
      stopEndpoint: "/hand_control/stop",
      StartBtn: "Enable Hand Gesture",
    },
    {
      id: 3,
      icon: BiSolidUserVoice,
      title: "Control your computer with just your Voice",
      description:
        "Take control of your mouse with voice commands. Launch apps, navigate, and click with ease using our voice-controlled mouse.",
      startEndpoint: "/voice_control/start",
      stopEndpoint: "/voice_control/stop",
      StartBtn: "Enable Voice Assistant",
    },
  ];

  // Function to get CSRF token from cookies
  const getCookie = (name) => {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
      const cookies = document.cookie.split(";");
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.substring(0, name.length + 1) === name + "=") {
          cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  };

  // Function to send a POST request to start the script
  const start = async (startAPI) => {
    const toastId = toast.loading("Starting...", { duration: 5000 });
    try {
      const response = await fetch(startAPI, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"),
        },
        credentials: "include",
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Request failed");
      }

      const data = await response.json();
      toast.dismiss(toastId);
      toast.success(data.message);
    } catch (error) {
      console.error("Fetch error:", error);
      //toast.dismiss(toastId);
      toast.error(error.message || "Failed to start");
    }
  };

  // Function to send a POST request to stop the script
  const stop = async (stopAPI) => {
    try {
      const response = await fetch(stopAPI, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"),
        },
        credentials: "include",
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Request failed");
      }

      const data = await response.json();
      toast.success(data.message || "Stopped");
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error(error.message || "Failed to stop");
    }
  };

  return (
    <div className="try-now px-20 py-5 my-20">
      <div className="  grid  gap-10 lg:grid-cols-3 place-content-center">
        {data.map((data) => (
          <div
            className=" bg-white bg-opacity-20 text-white p-5 space-y-3 rounded-lg text-center flex flex-col items-center "
            key={data.id}
          >
            <div className=" grid place-content-center w-14 h-14 rounded-full border-[2px] border-white items-center justify-center">
              <data.icon className=" text-4xl" />
            </div>
            <h2 className=" text-xl font-semibold tracking-wide">
              {data.title}
            </h2>
            <p className=" text-slate-200 tracking-wider">{data.description}</p>
            <button
              className=" bg-custom-bg text-gray-800 w-full py-2 rounded-full text-sm tracking-wide  hover:scale-y-110 font-semibold"
              onClick={() => start(data.startEndpoint)}
            >
              {data.StartBtn}
            </button>
            <button
              className=" bg-white text-gray-800 w-full py-2 rounded-full text-sm tracking-wide  hover:scale-y-110 font-semibold"
              onClick={() => stop(data.stopEndpoint)}
            >
              Disable
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Main;


