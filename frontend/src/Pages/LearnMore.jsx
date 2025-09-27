import React from "react";
import LearnmoreHero from "../Components/LearnmoreHero";
import Introduction from "../Components/Introduction";
import EyeTrackingSystem from "../Components/EyeTrackingSystem";
import EyeTrackingUseCase from "../Components/EyeTrackingUseCase";
import HandGestureControl from "../Components/HandGestureControl";
import HandSystemUseCase from "../Components/HandSystemUseCase";
import VoiceControl from "../Components/VoiceControl";
import VoiceUseCase from "../Components/VoiceUseCase";

const LearnMore = () => {
  return (
    <div className=" px-20 py-5 pt-[10%] ">
      <LearnmoreHero />
      <Introduction />
      <EyeTrackingSystem />
      <EyeTrackingUseCase />
      <HandGestureControl />
      <HandSystemUseCase />
      <VoiceControl />
      <VoiceUseCase />
    </div>
  );
};

export default LearnMore;
