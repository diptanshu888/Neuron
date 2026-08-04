import React from "react";

const ContactUs = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      <div className="text-center">

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Contact Us
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
          Have questions, suggestions, or feedback? We'd love to hear from you.
          Feel free to reach out through any of the channels below.
        </p>

      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-16">

        <div className="bg-white rounded-2xl border shadow-sm p-8">

          <h2 className="text-2xl font-semibold text-gray-900">
            Email
          </h2>

          <p className="mt-4 text-gray-600">
            For support, feedback, or collaboration.
          </p>

          <a
            href="mailto:pappu.aanshu12@gmail.com"
            className="mt-5 inline-block text-blue-600 hover:underline break-all"
          >
            pappu.aanshu12@gmail.com
          </a>

        </div>

        <div className="bg-white rounded-2xl border shadow-sm p-8">

          <h2 className="text-2xl font-semibold text-gray-900">
            LinkedIn
          </h2>

          <p className="mt-4 text-gray-600">
            Let's connect professionally.
          </p>

          <a
            href="https://www.linkedin.com/in/diptanshu-kumar-shaw-448115325/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block text-blue-600 hover:underline break-all"
          >
            linkedin.com/in/diptanshu-kumar-shaw-448115325
          </a>

        </div>

      </div>

      <div className="mt-20 bg-slate-900 rounded-3xl p-10 text-white text-center">

        <h2 className="text-3xl font-bold">
          Let's Build Better Learning Together
        </h2>

        <p className="mt-6 max-w-3xl mx-auto text-gray-300 leading-8">
          Whether you've found a bug, have an idea for a new feature, or simply
          want to share your feedback, your input is always appreciated. Neuron
          is continuously evolving to create a better learning experience for
          students.
        </p>

      </div>

    </div>
  );
};

export default ContactUs;