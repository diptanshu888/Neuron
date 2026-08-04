import React from "react";

const AboutUs = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          About Neuron
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
          Neuron is a student-first marketplace built to simplify the way
          students share knowledge. Whether you're looking for quality study
          material or want to earn by sharing your own notes, Neuron provides a
          secure and easy-to-use platform designed specifically for students.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">

        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <h2 className="text-2xl font-semibold text-gray-900">
            Our Mission
          </h2>

          <p className="mt-4 text-gray-600 leading-7">
            We believe quality study resources should be easily accessible to
            every student. Neuron aims to create a trusted platform where
            students can learn, share, and grow together.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <h2 className="text-2xl font-semibold text-gray-900">
            What We Offer
          </h2>

          <ul className="mt-4 space-y-3 text-gray-600 list-disc list-inside">
            <li>Buy verified study notes.</li>
            <li>Sell your own notes securely.</li>
            <li>AI-powered document assistance.</li>
            <li>Ratings and reviews.</li>
            <li>Secure payments using Razorpay.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <h2 className="text-2xl font-semibold text-gray-900">
            Why Neuron?
          </h2>

          <p className="mt-4 text-gray-600 leading-7">
            Neuron is built to encourage collaborative learning while rewarding
            students for their efforts. It combines secure note sharing with AI
            assistance to make studying smarter and more efficient.
          </p>
        </div>

      </div>

      <div className="mt-20 bg-slate-900 rounded-3xl p-10 text-white">

        <h2 className="text-3xl font-bold">
          Built for Students
        </h2>

        <p className="mt-5 text-gray-300 leading-8">
          Every feature in Neuron has been designed with students in mind—from
          discovering quality notes to securely purchasing them and getting
          AI-powered explanations for difficult topics. Our goal is to make
          learning simpler, faster, and more collaborative.
        </p>

      </div>

      <div className="mt-16 text-center">

        <h2 className="text-3xl font-semibold text-gray-900">
          Developed By
        </h2>

        <p className="mt-4 text-gray-600 leading-8 max-w-3xl mx-auto">
          Neuron was developed by <strong>Diptanshu Kumar Shaw</strong> as a
          full-stack web application using React, Node.js, Express, Prisma,
          PostgreSQL, Supabase, Cloudinary, Gemini AI, and Razorpay. The project
          showcases modern web development practices while solving a real-world
          problem faced by students.
        </p>

      </div>

    </div>
  );
};

export default AboutUs;