import React from "react";

const Footer = () => {
  return (
    <footer className="mt-20 bg-gray-100 border-t py-8 px-6 text-center">

      <h2 className="text-xl font-bold text-blue-600">
        LeadDesk Mini
      </h2>

      <p className="mt-3 text-gray-600">
        Capture and manage your leads efficiently.
      </p>

      <div className="flex justify-center gap-6 mt-5 text-sm text-gray-500">
        <span>Home</span>
        <span>Admin</span>
        <span>Contact</span>
      </div>

      <p className="mt-6 text-sm text-gray-500">
        Built for{" "}
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          Digital Heroes Training Task
        </a>
      </p>

      <p className="mt-2 text-sm text-gray-400">
        © 2026 LeadDesk Mini. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;