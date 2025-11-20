
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-red-900 text-white p-4 text-center mt-12">
      <p>&copy; All Reserved to Shanes' Opinion</p>

      <p className="mt-2">
        Check out Movies at{" "}
        <a
          href="https://AMC.com"
          className="text-blue-400 underline"
        >
          AMC Theaters
        </a>{" "}
        and{" "}
        <a
          href="https://Letterboxd.com"
          className="text-pink-400 underline"
        >
          Letterboxd
        </a>
      </p>
    </footer>
  );
};

export default Footer;
