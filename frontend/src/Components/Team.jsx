import React from "react";
import { Link, } from "react-scroll";
import { GoArrowUpRight } from "react-icons/go";
import avatarSadia from "../assets/sad.jpg";
import avatarSamia from "../assets/sam.jpg";
import { BiLogoGmail } from "react-icons/bi";
import { FaLinkedin } from "react-icons/fa";
import { BsFacebook } from "react-icons/bs";
import { RiInstagramFill } from "react-icons/ri";
import { IoLogoGithub } from "react-icons/io";

const Team = () => {
  const teamData = [
    {
      id: 1,
      image: avatarSadia,
      name: "Sadia Ajmal",
      roleTitle: "Web Developer",
      email: "mailto:sadiaajmal463@gmail.com",
      linkedin: "https://www.linkedin.com/in/sadia-ajmal",
      facebook: "https://www.facebook.com/share/1A8aM3tdMh/",
      instagram: "https://instagram.com/sadia_ajmal.sa",
      github: "https://github.com/SadiaAjmal",
      roleDescription:
        "As a full-stack developer, I bring expertise in crafting intuitive interfaces and robust back-end systems to our project. With proficiency in React for front-end development and Django for server-side solutions, I've built comprehensive features across our application stack. My focus remains on creating seamless user interactions while ensuring our platform is scalable, functional, and visually polished.",
    },

    {
      id: 2,
      image: avatarSamia,
      name: "Samia Saeed",
      roleTitle: "Aspiring AI Innovator",
      email: "mailto:Samiiasaeed@gmail.com",
      linkedin: "https://www.linkedin.com/in/samia-%F0%9F%91%91-388572335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      facebook: "#",
      instagram: "https://www.instagram.com/life_is_black_and_white",
      github: "#",
      roleDescription:"I’m a passionate learner with a strong interest in artificial intelligence and a growing expertise in Python. My curiosity drives me to explore how machines can think, adapt, and interact with the world more intelligently. I’m especially drawn to projects that combine creativity with technology to make life easier and more accessible. I believe in continuous learning, embracing challenges, and turning ideas into impact through AI.",
    },
  ];

  return (
    <div className="flex items-center justify-between w-full py-16 gap-20">
      {/* Text  container - Meet the team etc left side*/}

      <div className="text-container w-1/2 space-y-10 tracking-wider">
        <h1 className="text-white text-5xl">Our Team</h1>
        <h2 className="text-white text-4xl">Meet The Team</h2>
        <p className="text-justify">
          Our team is built on a foundation of complementary skills and a shared
          passion for innovation. With a deep understanding of both front-end
          and back-end technologies, we're able to design and develop
          comprehensive solutions that meet the needs of our users. From
          crafting engaging user interfaces to developing intelligent back-end
          systems, our collaborative approach ensures that every aspect of our
          project is meticulously considered and expertly executed.
        </p>

        {/*  buttons  */}

        <div className="get-started w-fit">
          <Link to="get-started" smooth={true} offset={-100} duaration={300}>
            {" "}
            <div className=" hover:text-gray-800 hover:bg-custom-bg font-semibold px-5 py-2 rounded-full flex items-center justify-center gap-3 border-[1px] hover:border-custom-bg duration-300 cursor-pointer">
              <button className="  text-md  ">Get Started</button>
              <div className=" bg-white p-1 text-gray-800 rounded-full text-xl">
                <GoArrowUpRight />
              </div>{" "}
            </div>
          </Link>
        </div>
      </div>

      {/* Individual profiles of team members */}

      <div className=" w-1/2 space-y-5">
        {teamData.map((data) => (
          <div
            className=" bg-white bg-opacity-20 text-white p-5 space-y-3 rounded-lg text-center flex flex-col items-center"
            key={data.id}
          >
            <div className="w-full flex items-center justify-start gap-10">
              <div>
                <img
                  src={data.image}
                  alt="avatar"
                  className="rounded-full w-14 h-14"
                />{" "}
              </div>

              {/*   name and role container  */}
              <div className=" flex flex-col items-start">
                <h1 className="text-2xl font-semibold tracking-wider">
                  {data.name}
                </h1>
                <h2 className=" text-slate-100 font-semibold tracking-wide">
                  {data.roleTitle}
                </h2>
              </div>
            </div>

            <p className=" text-sm text-slate-200 tracking-wider text-justify">
              {data.roleDescription}
            </p>

<h1 className="text-md font-semibold tracking-wider ">Contact me</h1>
            <div className="flex items-center gap-5">
              <a href={data.email} target="_blank">
                <BiLogoGmail className=" w-5 text-slate-100 hover:text-white h-5 hover:scale-125" />
              </a>

              <a href={data.linkedin} target="_blank">
                <FaLinkedin className=" w-5 text-slate-100 hover:text-white h-5 hover:scale-125" />
              </a>

              <a href={data.facebook} target="_blank">
                <BsFacebook className=" w-5 text-slate-100 hover:text-white h-5 hover:scale-125" />
              </a>

              <a href={data.instagram} target="_blank">
                <RiInstagramFill className=" w-5 text-slate-100 hover:text-white h-5 hover:scale-125" />
              </a>
              <a href={data.github} target="_blank">
                <IoLogoGithub className=" w-5 text-slate-100 hover:text-white h-5 hover:scale-125" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
