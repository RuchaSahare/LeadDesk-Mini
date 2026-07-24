import React, { useState } from "react";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

const LeadForm = () => {

  const { addLead } = useAppContext();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const { name, email, budget, message } = formData;

    if (!name.trim() || !email.trim() || !budget || !message.trim()) {
      return toast.error("Please fill all fields");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return toast.error("Please enter a valid email");
    }

    if (Number(budget) <= 0) {
      return toast.error("Budget must be greater than 0");
    }

    if (message.trim().length < 10) {
      return toast.error("Message should be at least 10 characters");
    }

    setLoading(true);

    const success = await addLead({
      name: name.trim(),
      email: email.trim(),
      budget: Number(budget),
      message: message.trim(),
    });

    if (success) {
      setFormData({
        name: "",
        email: "",
        budget: "",
        message: "",
      });
    }

    setLoading(false);

  };

  return (

    <div className="bg-white shadow-lg rounded-xl p-8">

      <h2 className="text-3xl font-bold text-center mb-6">
        Submit Your Requirement
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="number"
          name="budget"
          placeholder="Budget"
          value={formData.budget}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          rows="5"
          name="message"
          placeholder="Project Requirement"
          value={formData.message}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
        >
          {loading ? "Submitting..." : "Submit Lead"}
        </button>

      </form>

    </div>

  );

};

export default LeadForm;