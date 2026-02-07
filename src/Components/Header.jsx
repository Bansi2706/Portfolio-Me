import React, { useState } from "react";
import PortfolioImg from "../Assets/2.png";
import { Link as ScrollLink } from "react-scroll";
import Education from "./Education";
import Skills from "./Skill";
import Projects from "./Projects";
import Contact from "./Contact";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = ["Home", "Education", "Skill", "Project", "Contact"];

  // Function to handle the activation of a link
  const handleSetActive = (to) => {
    console.log(to);
  };

  return (
    <>
    <section className="relative min-h-screen w-full overflow-hidden">
      <header
        className="w-full fixed top-0 left-0 z-50 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://dizme.vercel.app/img/slider/1.jpg')",
        }}
      >
        <div className="bg-white/80 backdrop-blur-md">
          <div className="container mx-auto px-6 py-4 flex items-center justify-around">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-user text-xl"></i>
              <span className="text-orange-600 text-2xl font-bold">Banc</span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-8 font-medium text-black">
              <ScrollLink
                to="home"
                smooth={true}
                duration={500}
                className="cursor-pointer border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition"
              >
                Home
              </ScrollLink>

              <ScrollLink
                to="education"
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition"
              >
                Education
              </ScrollLink>

              <ScrollLink
                to="skills"
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition"
              >
                Skills
              </ScrollLink>

              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition"
              >
                Projects
              </ScrollLink>

              <ScrollLink
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition"
              >
                Contact
              </ScrollLink>

              <a
                href="/cv.pdf"
                className="border-2 border-orange-500 px-5 py-2 rounded-full hover:bg-orange-500 hover:text-white transition duration-500"
              >
                Download CV
              </a>
            </nav>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-3xl text-orange-600"
              onClick={() => setIsOpen(!isOpen)}
            >
              ☰
            </button>
          </div>

          {/* Mobile Dropdown */}
          {isOpen && (
            <div className="md:hidden bg-white/95 px-6 py-4 space-y-4 font-medium text-black text-center">
              <a
                href="#home"
                className="block border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition pb-1"
              >
                Home
              </a>
              <a
                href="#about"
                className="block border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition pb-1"
              >
                About
              </a>
              <a
                href="#services"
                className="block border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition pb-1"
              >
                Services
              </a>
              <a
                href="#portfolio"
                className="block border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition pb-1"
              >
                Portfolio
              </a>
              <a
                href="#contact"
                className="block border-b-2 border-transparent hover:border-orange-600 hover:text-orange-600 transition pb-1"
              >
                Contact
              </a>
              <a
                href="https://drive.google.com/file/d/1dISeNSqf4GgD4xIeeCFdezswjLfGE5yc/view?usp=drive_link"
                target="_blank"
                className="inline-block border-2 border-orange-500 px-5 py-2 rounded-full hover:bg-orange-500 hover:text-white transition"
              >
                Download CV
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Home page */}
      <section id="home" className="relative min-h-screen w-full overflow-hidden">
        {/* Background Image */}
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="https://dizme.vercel.app/img/slider/1.jpg"
          alt="Background"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-white/70 md:bg-white/60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-center md:justify-between min-h-screen px-5 sm:px-10 md:px-20 gap-10">
          {/* Left Text Section */}
          <div className="text-center md:text-left max-w-xl">
            <h3 className="text-orange-500 text-lg md:text-xl font-semibold">
              Hello, I'm
            </h3>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 mt-2">
              Bansi <span className="text-gray-900">Vataliya</span>
            </h1>

            <h2 className="text-base sm:text-lg md:text-2xl mt-4">
              A{" "}
              <span className="text-green-500 font-semibold">
                Web Developer
              </span>{" "}
              From <span className="text-blue-500">India</span>
            </h2>

            <p className="mt-4 text-[#6f6b80] text-sm sm:text-base leading-relaxed">
              I'm a web developer passionate about turning ideas into
              functional, engaging, and visually appealing web applications.
            </p>

            {/* Buttons + Socials */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
              <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition duration-300">
                About Me
              </button>

              <div className="flex gap-4 text-gray-700 text-xl">
                <a href="#" className="hover:text-orange-500">
                  <i className="fab fa-facebook-f"></i>
                </a>

                <a
                  href="https://x.com/BansiVataliya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-500"
                >
                  <i className="fab fa-twitter"></i>
                </a>

                <a
                  href="https://www.linkedin.com/in/bansi-vataliya-a13962220/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-500"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>

                <a
                  href="https://github.com/Bansi2706"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-500"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="flex justify-center">
            <img
              src={PortfolioImg}
              alt="Profile"
              className="w-40 sm:w-56 md:w-80 lg:w-96 rounded-full shadow-xl"
            />
          </div>
        </div>
      </section>

      </section>

      <Education id="education" />
      <Skills id="skills" />
      <Projects id="projects" />
      <Contact id="contact" />
    </>
  );
};

export default Header;
