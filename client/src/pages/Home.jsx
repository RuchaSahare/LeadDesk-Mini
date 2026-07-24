import React from "react";
import LeadForm from "../components/LeadForm";

const Home = () => {
  return (
    <div className="py-12">

      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900">
          LeadDesk Mini
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Capture, organize and manage business leads effortlessly.
        </p>

        <a
          href="#lead-form"
          className="inline-block mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </a>
      </section>

      {/* Features */}

      <section className="grid md:grid-cols-3 gap-6 mt-20">

        <div className="border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">
            Lead Collection
          </h2>

          <p className="text-gray-600">
            Capture leads with a clean and simple form including
            budget and message details.
          </p>
        </div>

        <div className="border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">
            Secure Admin Panel
          </h2>

          <p className="text-gray-600">
            Login securely and manage all submitted leads from one dashboard.
          </p>
        </div>

        <div className="border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">
            Status Tracking
          </h2>

          <p className="text-gray-600">
            Update every lead as New, Contacted or Closed.
          </p>
        </div>

      </section>

      {/* Lead Form */}

      <section
        id="lead-form"
        className="mt-20 max-w-3xl mx-auto"
      >
        <LeadForm />
      </section>

    </div>
  );
};

export default Home;