import React from "react";

const Contact = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-20 bg-white" id="contact">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-600">
            Contact Me
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed mt-4">
            Please fill out the form below to contact me.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-red-100">
                📍
              </div>
              <div>
                <h4 className="text-lg font-semibold">Address</h4>
                <p className="text-gray-500">Rajkot, Gujarat</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-100">
                ✉️
              </div>
              <div>
                <h4 className="text-lg font-semibold">Email</h4>
                <p className="text-gray-500 break-all">
                  bansivataliya236@gmail.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100">
                📞
              </div>
              <div>
                <h4 className="text-lg font-semibold">Phone</h4>
                <p className="text-gray-500">+91 9265025635</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-6 w-full">
            
            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            {/* Phone + Subject */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Phone"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            {/* Message */}
            <textarea
              rows="5"
              placeholder="Write your message here"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />

            {/* Button */}
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition"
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
