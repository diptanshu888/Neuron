import React from "react";

const Terms = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      <div className="text-center">

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Terms & Conditions
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Last Updated: {new Date().toLocaleDateString()}
        </p>

      </div>

      <div className="mt-14 space-y-10">

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            1. Acceptance of Terms
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            By accessing or using Neuron, you agree to comply with these Terms
            and Conditions. If you do not agree with any part of these terms,
            please do not use the platform.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            2. User Responsibilities
          </h2>

          <ul className="mt-4 list-disc pl-6 text-gray-600 space-y-2">
            <li>Provide accurate account information.</li>
            <li>Do not upload copyrighted or illegal content.</li>
            <li>Respect other users and their intellectual property.</li>
            <li>Use the platform only for lawful purposes.</li>
          </ul>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            3. Buying and Selling Notes
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            Users may upload notes for sale or purchase notes uploaded by other
            users. Sellers are responsible for ensuring that their uploaded
            content is original or that they have the necessary rights to share
            it.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            4. Payments
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            All payments are processed securely through Razorpay. Once a
            purchase is successfully completed, the buyer receives access to the
            purchased note according to the platform's policies.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            5. AI Assistance
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            AI-generated explanations are intended only as learning aids. They
            may occasionally contain inaccuracies and should not be considered
            as official academic material.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            6. Prohibited Activities
          </h2>

          <ul className="mt-4 list-disc pl-6 text-gray-600 space-y-2">
            <li>Uploading malicious or harmful files.</li>
            <li>Attempting unauthorized access to the platform.</li>
            <li>Impersonating another user.</li>
            <li>Using the platform for fraudulent activities.</li>
          </ul>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            7. Limitation of Liability
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            Neuron is provided on an "as is" basis. We do not guarantee that the
            platform will always be error-free or uninterrupted. We are not
            responsible for any losses arising from the use of the platform.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            8. Changes to These Terms
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            We may update these Terms and Conditions from time to time. Changes
            become effective immediately after they are published on this page.
          </p>

        </section>

        <section>

          <h2 className="text-2xl font-semibold text-gray-900">
            9. Contact
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            If you have any questions regarding these Terms & Conditions,
            please contact us at:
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

export default Terms;