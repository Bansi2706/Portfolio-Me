import React, { useState } from "react";

const Education = () => {
  // Track which item is open
  const [openIndexEdu, setOpenIndexEdu] = useState(0);
  const [openIndexExp, setOpenIndexExp] = useState(0);

  const toggleEduItem = (index) => {
    setOpenIndexEdu(openIndexEdu === index ? null : index);
  };

  const toggleExpItem = (index) => {
    setOpenIndexExp(openIndexExp === index ? null : index);
  };

  const educationData = [
    {
      title: "B.E (Computer Science Engineering)",
      year: "2021 - 2024",
      desc: "Gardi Vidyapith is a very well-known group of institutes in Rajkot. Gardi Vidyapith believes that practical knowledge plays a vital role in the 360° development of the student, therefore various activities are organized accordingly.",
      place: "B.H Gardi College of Engineering and Technology - [CGPA - (8.56)]",
    },
    {
      title: "H.S.C",
      year: "2018 - 2020",
      place: "Percentage - (75%)",
      desc: "Shree K.G Dholakiya School ",
    },
    {
      title: "S.S.C",
      year: "2017 - 2018",
      place: "Percentage - (86%)",
      desc: "Matu Shree L.G Dholakiya School ",
    },
  ];

   const experienceData = [
    {
      title: "Frontend Developer",
      year: "2024",
      desc: "Building responsive and scalable websites with React.js and Tailwind CSS, focusing on performance and accessibility.",
      place: "Vasant software Solutions (3-Months)",
    }
  ];

  return (
    <section className="py-30 bg-[#FDFCFB]" id="education">
      <div className="container mx-auto px-6 md:px-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-600">
            Education & Experience
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We combine innovative design and clean development to create websites that are fast, secure, and meaningful for users.
          </p>
        </div>

        {/* Main Box */}
        <div className="grid md:grid-cols-3 gap-8 items-start mt-22">
          {/* Left - Education Icon */}
          <div className="flex flex-col items-center bg-gray-50 rounded-lg p-8 shadow-sm">
            <img
              src="https://mannatthemes.com/selfown/default/images/personal/school.png"
              alt="Education"
              className="w-40 mb-6"
            />
            <h3 className="text-xl font-semibold text-gray-800">Education</h3>
          </div>

          {/* Right - Accordion */}
          <div className="md:col-span-2">
            {educationData.map((item, index) => (
              <div
                key={index}
                className="mb-4 border-b border-gray-200 pb-4 cursor-pointer"
              >
                <div
                  className="flex justify-between items-center"
                  onClick={() => toggleEduItem(index)}
                >
                  <h4 className="text-lg font-medium text-gray-800">
                      <span className="mr-5 text-orange-600 text-2xl">{openIndexEdu === index ? "−" : "+"}</span>
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500 text-sm">{item.year}</span>
                    <span className="text-xl font-bold text-gray-700">
                    </span>
                  </div>
                </div>

                {/* Dropdown Content */}
                {openIndexEdu === index && item.desc && (
                  <div className="mt-3 pl-2">
                    <p className="text-gray-600">{item.desc}</p>
                    {item.place && (
                      <p className="font-semibold text-gray-900 mt-1">
                        {item.place}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Box */}
        <div className="grid md:grid-cols-3 gap-8 items-start mt-22">
          {/* Left - Education Icon */}
          <div className="flex flex-col items-center bg-gray-50 rounded-lg p-8 shadow-sm">
            <img
              src="https://mannatthemes.com/selfown/default/images/personal/job.png"
              alt="Experience"
              className="w-40 mb-6"
            />
            <h3 className="text-xl font-semibold text-gray-800">Experience</h3>
          </div>

          {/* Right - Accordion */}
          <div className="md:col-span-2">
            {experienceData.map((item, index) => (
              <div
                key={index}
                className="mb-4 border-b border-gray-200 pb-4 cursor-pointer"
              >
                <div
                  className="flex justify-between items-center"
                  onClick={() => toggleExpItem(index)}
                >
                  <h4 className="text-lg font-medium text-gray-800">
                      <span className="mr-5 text-orange-600 text-2xl">{openIndexExp === index ? "−" : "+"}</span>
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500 text-sm">{item.year}</span>
                    <span className="text-xl font-bold text-gray-700">
                    </span>
                  </div>
                </div>

                {/* Dropdown Content */}
                {openIndexExp === index && item.desc && (
                  <div className="mt-3 pl-2">
                    <p className="text-gray-600">{item.desc}</p>
                    {item.place && (
                      <p className="font-semibold text-gray-900 mt-1">
                        {item.place}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
