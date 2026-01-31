import React from "react";

const projects = [
  {
    name: "Box-Model",
    link: "https://68dfe5efbc1d9b1342787ab1--box-model-b.netlify.app/",
    tech: ["HTML", "CSS"],
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
  },
  {
    name: "Selectors and Combinators",
    link: "https://selectors-and-combinators.netlify.app/",
    tech: ["HTML", "CSS", "Selectors"],
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
  },
  {
    name: "Tripadvisor",
    link: "https://tripadvisor-project-b.netlify.app/",
    tech: ["HTML", "CSS"],
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
  },
  {
    name: "Bootstrap - Portfolio",
    link: "https://portfolio-bootstrap-b.netlify.app/",
    tech: ["Bootstrap", "CSS"],
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: "Blinkit",
    link: "https://blinkit-b.netlify.app/",
    tech: ["Bootstrap", "CSS", "Media"],
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Blinkit-yellow-rounded.svg/3500px-Blinkit-yellow-rounded.svg.png",
  },
  {
    name: "Bootstrap - Cake Shop",
    link: "https://cake-shop-b.netlify.app/",
    tech: ["Bootstrap", "CSS"],
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: "Weather API",
    link: "https://weather-api-r.netlify.app/",
    tech: ["HTML", "CSS", "API", "JavaScript"],
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9A-CWmqXzSiNyLtbX01bsS0CFXCXlsvzQPtUfQGn6pVFVWjIKAk8qACkjA6ThctuXYvU&usqp=CAU",
  },
  {
    name: "Todo List",
    link: "https://todo-list-js-b.netlify.app/",
    tech: ["HTML", "CSS","JavaScript", "localStorage"],
    logo: "https://cdn-icons-png.flaticon.com/512/4697/4697260.png",
  },
  {
    name: "Quiz-app",
    link: "https://quiz-app-react-b.netlify.app/",
    tech: ["React","Tailwind", "Hooks"],
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
  },
  {
    name: "Meal-API",
    link: "https://68dfee32231b7a052ef49af9--frolicking-kitten-5ae4c3.netlify.app/",
    tech: ["API", "Tailwind", "React", "Hooks"],
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
  },
  {
    name: "Salesforce",
    link: "https://salesforce-r.netlify.app/",
    tech: ["React", "Tailwind","Salesforce"],
    logo: "https://cdn.worldvectorlogo.com/logos/salesforce-2.svg",
  },
  // {
  //   name: "Salesforce",
  //   link: "https://example.com",
  //   tech: ["React", "Tailwind","Salesforce"],
  //   logo: "https://cdn.worldvectorlogo.com/logos/salesforce-2.svg",
  // },
];

const Projects = () => {
  return (
    <section
      className="py-16 bg-gradient-to-br from-gray-50 to-gray-100"
      id="projects"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4 text-indigo-700 relative inline-block">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-orange-600">
            My Projects
          </h2>
          {/* underline effect */}
          <span className="absolute left-0 -bottom-1 w-full h-1 bg-indigo-300 rounded-full"></span>
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Here are some of my featured projects showcasing my web development
          skills.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl p-6 shadow-md overflow-hidden group transition-all duration-300"
            >
              {/* Fancy border hover effect using ::before and ::after */}
              <div
                className="absolute inset-0 rounded-2xl border border-transparent 
                              before:absolute before:inset-0 before:bg-gradient-to-r before:from-indigo-500 before:to-orange-500 
                              before:opacity-0 before:transition-opacity before:duration-500 
                              after:absolute after:inset-[2px] after:bg-white after:rounded-2xl 
                              group-hover:before:opacity-100"
              ></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Logo + Link */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-indigo-50 transition">
                    <img
                      src={project.logo}
                      alt={project.name}
                      className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-indigo-600 font-medium hover:underline"
                  >
                    Visit →
                  </a>
                </div>

                {/* Title */}
                <h3 className="text-xl flex justify-start font-semibold mb-4 text-gray-800 group-hover:text-orange-500 transition-colors">
                  {project.name}
                </h3>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-indigo-50 text-indigo-700 shadow-sm group-hover:bg-indigo-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
