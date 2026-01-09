import React from "react";

const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 z-20 w-full p-4 bg-white border-t border-gray-200 shadow md:p-6 dark:bg-gray-800 dark:border-gray-600 text-center">
      <span className="text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()}{" "}
        <a href="https://my-filmfiesta.com/" className="hover:underline">
          FilmFiesta&trade;
        </a>{" "}
        | All Rights Reserved.
      </span>
    </footer>
  );
};

export default Footer;
