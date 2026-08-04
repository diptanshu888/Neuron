import React from "react";

const Privacy = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      <div className="text-center">

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Privacy Policy
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Last Updated: {new Date().toLocaleDateString()}
        </p>

      </div>

      <div className="mt-14 space-y-10">

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            1. Introduction
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            Welcome to Neuron. Your privacy is important to us. This Privacy
            Policy explains how we collect, use, and protect your information
            when you use our platform.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            2. Information We Collect
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            We may collect the following information:
          </p>

          <ul className="mt-4 list-disc pl-6 text-gray-600 space-y-2">
            <li>Name and email address.</li>
            <li>Profile information.</li>
            <li>Study notes uploaded by users.</li>
            <li>Purchase history.</li>
            <li>Ratings and reviews submitted by users.</li>
          </ul>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            3. How We Use Your Information
          </h2>

          <ul className="mt-4 list-disc pl-6 text-gray-600 space-y-2">
            <li>To provide access to the platform.</li>
            <li>To process note purchases.</li>
            <li>To improve user experience.</li>
            <li>To provide AI-powered assistance.</li>
            <li>To maintain platform security.</li>
          </ul>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            4. Payments
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            Payments are securely processed through Razorpay. Neuron does not
            store your debit card, credit card, or banking information.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            5. AI Assistance
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            AI responses are generated to help users understand uploaded study
            material. While we strive for accuracy, AI-generated content may not
            always be correct. Users should verify important information before
            relying on it.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            6. Data Security
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            We take reasonable measures to protect your personal information.
            However, no online platform can guarantee complete security.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            7. Third-Party Services
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            Neuron uses trusted third-party services such as Supabase,
            Cloudinary, Gemini AI, and Razorpay to provide storage, AI features,
            and payment processing.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            8. Contact
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            If you have any questions regarding this Privacy Policy, please
            contact us at:
          </p>

          <a
            href="mailto:pappu.aanshu12@gmail.com"
            className="mt-4 inline-block text-blue-600 hover:underline"
          >
            pappu.aanshu12@gmail.com
          </a>

        </section>

      </div>

    </div>
  );
};

export default Privacy;