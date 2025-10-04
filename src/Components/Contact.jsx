import React from "react";

const Contact = () => {
  return (
    <section className="py-16 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-600">
            Contact Me
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed mt-6">
            Please fill out the form on this section to contact with me.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 ml-30 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-100">
                <span className="text-red-500 text-xl">📍</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Address</h4>
                <p className="text-gray-500">Rajkot, Gujarat</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-100">
                <span className="text-green-600 text-xl">✉️</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Email</h4>
                <p className="text-gray-500">bansivataliya236@gmail.com</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-purple-100">
                <span className="text-purple-600 text-xl">📞</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Phone</h4>
                <p className="text-gray-500">+91 9265025635</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-6">
            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-16">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Phone + Subject */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-16">
              <input
                type="text"
                placeholder="Your Phone"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Message */}
            <textarea
              rows="5"
              placeholder="Write your message here"
              className="w-[88%] px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>

            {/* Button */}
            <button
              type="submit"
              className="px-8 py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition duration-300"
            >
              Submit Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
