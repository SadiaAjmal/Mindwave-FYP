import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProjectOverview from "../Components/ProjectOverview";
import Mission from "../Components/Mission";
import Team from "../Components/Team";

const About = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.shouldScrollToTop) {
      // Smooth scroll to top after navigation
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      // Clear the state after scrolling
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className=" px-20 py-5 pt-[10%] ">
      <ProjectOverview />
      <Mission />
      <Team />
    </div>
  );
};

export default About;
