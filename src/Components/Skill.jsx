import React from "react";

const Skills = () => {
  const skills = [
    {
      title: "HTML",
      desc: "Creating semantic, SEO-friendly, and accessible web pages.",
      icon: "fa-brands fa-html5",
      color: "bg-orange-100 text-orange-500 hover:text-orange-600",
    },
    {
      title: "CSS",
      desc: "Designing responsive, adaptive, and pixel-perfect layouts.",
      icon: "fa-brands fa-css3-alt",
      color: "bg-blue-100 text-blue-500 hover:text-blue-600",
    },
    {
      title: "JavaScript",
      desc: "Adding interactivity, logic, and dynamic features to websites.",
      icon: "fa-brands fa-js",
      color: "bg-yellow-100 text-yellow-500 hover:text-yellow-600",
    },
    {
      title: "React",
      desc: "Building fast, scalable, and reusable UI components.",
      icon: "fa-brands fa-react",
      color: "bg-cyan-100 text-cyan-500 hover:text-cyan-600",
    },
    {
      title: "C / C++",
      desc: "Strong foundation in programming, OOP, and problem-solving.",
      icon: "fa-solid fa-code",
      color: "bg-green-100 text-green-600 hover:text-green-700",
    },
    {
      title: "DSA",
      desc: "Efficient problem solving with algorithms and data structures.",
      icon: "fa-solid fa-diagram-project",
      color: "bg-purple-100 text-purple-600 hover:text-purple-700",
    },
    {
      title: "Firebase",
      desc: "Authentication, hosting, and real-time database services.",
      icon: "fa-solid fa-fire",
      color: "bg-red-100 text-red-500 hover:text-red-600",
    },
    {
      title: "GitHub",
      desc: "Version control and team collaboration using Git & GitHub.",
      icon: "fa-brands fa-github",
      color: "bg-gray-200 text-black hover:text-gray-700",
    },
    {
      title: "Database",
      desc: "Designing and managing SQL/NoSQL databases.",
      icon: "fa-solid fa-database",
      color: "bg-indigo-100 text-indigo-600 hover:text-indigo-700",
    },
  ];

  return (
    <section className="py-16 bg-gray-50" id="skills">
      <div className="container mx-auto px-6 md:px-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-600">
            My Skills
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Here are the technologies I use to build creative and high-performance web applications.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl shadow-md transition hover:shadow-xl group"
            >
              {/* Icon */}
              <div
                className={`w-18 h-18 flex items-center justify-center rounded-full ${skill.color} mb-6 transition transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg`}
              >
                <i className={`${skill.icon} text-4xl`}></i>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {skill.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
