// SocialMediaIcon.jsx
import React, { useState } from "react";
import PropTypes from "prop-types";
import avatarSadia from "../assets/sad.jpg";
import avatarSamia from "../assets/sam.jpg";

function SocialMediaIcon({
  icon: IconComponent,
  links,
  dropdownClassName = "",
}) {
  const [showDropdown, setShowDropdown] = useState(false);

  const profiles = [
    {
      name: "Sadia Ajmal",
      link: links.your,
      avatar: avatarSadia,
      role: "Web Developer",
    },
    {
      name: "Samia Saeed",
      link: links.partner,
      avatar: avatarSamia,
      role: "AI Specialist",
    },
  ];

  const positionClasses = "bottom-full mb-2 -translate-x-1/2";

  const handleOpenLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
    setShowDropdown(false);
  };

  return (
    <div
      className={`relative group `}
      onMouseEnter={() => setShowDropdown(true)}
      onMouseLeave={() => setShowDropdown(false)}
      role="button"
      tabIndex="0"
    >
      <IconComponent className="transition-transform duration-200 w-5 h-5 text-white hover:scale-110 cursor-pointer" />

      {showDropdown && (
        <div
          className={`absolute ${positionClasses} w-48 bg-white rounded-lg shadow-lg z-50 ${dropdownClassName}`}
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <h1 className="text-center text-gray-800 py-2 font-semibold">
            Get in Touch with
          </h1>
          <ul className="py-1">
            {profiles.map((profile) => (
              <li key={profile.name}>
                <button
                  onClick={() => handleOpenLink(profile.link)}
                  className="w-full px-3 py-2 text-left hover:bg-blue-50 transition-colors flex items-center gap-2"
                >
                  <img
                    src={profile.avatar}
                    className="w-9 h-9 rounded-full"
                    alt={`${profile.name}'s Avatar`}
                  />
                  <div>
                    <p className="text-gray-700 text-md font-medium">
                      {profile.name}
                    </p>
                    <p className="text-gray-500 text-xs">{profile.role}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

SocialMediaIcon.propTypes = {
  icon: PropTypes.elementType.isRequired,
  links: PropTypes.shape({
    your: PropTypes.string.isRequired,
    partner: PropTypes.string.isRequired,
  }).isRequired,
  dropdownClassName: PropTypes.string,
};

export default SocialMediaIcon;
