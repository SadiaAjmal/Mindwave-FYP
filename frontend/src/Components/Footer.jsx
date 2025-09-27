import React, { useRef } from "react";
import { NavLink } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-scroll";
import SocialMediaIcon from "./SocialMediaIcon";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { IoLogoLinkedin } from "react-icons/io5";
import logo from "../assets/logo.jpg";

const Footer = () => {
  // Create a ref for the scroll animation
  const scrollAnimationRef = useRef(null);

  // Custom scroll function with duration control
  const smoothScrollToTop = (duration = 1000) => {
    // Cancel any ongoing scroll animation
    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
    }

    const start = window.pageYOffset;
    const startTime = performance.now();

    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Cubic ease-out function for smooth animation
      const ease = (progress) =>
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, start - start * ease(progress));

      if (progress < 1) {
        scrollAnimationRef.current = requestAnimationFrame(animateScroll);
      } else {
        scrollAnimationRef.current = null;
      }
    };

    scrollAnimationRef.current = requestAnimationFrame(animateScroll);
  };

  const handleLogoClick = () => {
    // Use 3000ms (3 seconds) for the scroll duration
    smoothScrollToTop(2000);
  };

  const socialMediaData = [
    {
      id: 1,
      icon: FaXTwitter,
      links: {
        your: "https://twitter.com/sadia__ajmal?s=09",
        partner:
          "https://www.linkedin.com/in/samia-%F0%9F%91%91-388572335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      },
    },
    {
      id: 2,
      icon: FaFacebook,
      links: {
        your: "https://www.facebook.com/share/1A8aM3tdMh/",
        partner: "#",
      },
    },
    {
      id: 3,
      icon: RiInstagramFill,
      links: {
        your: "https://instagram.com/sadia_ajmal.sa",
        partner:
          "https://www.instagram.com/life_is_black_and_white?igsh=ZWRvY2pzd3c3eTk2",
      },
    },
    {
      id: 4,
      icon: IoLogoLinkedin,
      links: {
        your: "https://www.linkedin.com/in/sadia-ajmal",
        partner:
          "https://www.linkedin.com/in/samia-%F0%9F%91%91-388572335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      },
    },
  ];
  return (
    <div className=" px-20 space-y-14 my-10 text-slate-400">
      <div className=" bg-slate-500 h-[1px]"></div>

      <div className="container flex items-center justify-between">
        <div className="logo cursor-pointer">
          <button
            onClick={handleLogoClick}
            className="bg-transparent border-none p-0 cursor-pointer focus:outline-none"
            aria-label="Scroll to top"
          >
            <img className="w-16 h-16 rounded-full" src={logo} alt="logo" />
          </button>
        </div>

        <div className="item-list">
          <ul className=" flex items-center justify-between gap-5">
            <NavLink
              style={({ isActive }) => ({
                color: isActive ? "white" : " ",
              })}
              to="/"
            >
              <li className=" cursor-pointer hover:text-white">Home</li>
            </NavLink>

            <NavLink
              style={({ isActive }) => ({
                color: isActive ? "white" : " ",
              })}
              to="/about"
            >
              <li className=" cursor-pointer hover:text-white">About</li>
            </NavLink>
            <NavLink
              style={({ isActive }) => ({
                color: isActive ? "white" : " ",
              })}
              to="/features"
            >
              <li className=" cursor-pointer hover:text-white">Features</li>
            </NavLink>
          </ul>
        </div>

        <div className="contact flex items-center gap-5">
          {socialMediaData.map((platform, index) => (
            <SocialMediaIcon
              key={index}
              icon={platform.icon}
              links={platform.links}
              dropdownPosition="bottom"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
