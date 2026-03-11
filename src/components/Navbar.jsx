import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [active, setActive] = useState("home");

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="bg-black text-white p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        <h1 className="text-xl font-bold">Rajneesh</h1>

        <ul className="flex gap-6 items-center">

          <li>
            <a href="#home" className={active === "home" ? "text-blue-500 font-bold" : "hover:text-gray-300"}>Home</a>
          </li>

          <li>
            <a href="#about" className={active === "about" ? "text-blue-500 font-bold" : "hover:text-gray-300"}>About</a>
          </li>

          <li>
            <a href="#skills" className={active === "skills" ? "text-blue-500 font-bold" : "hover:text-gray-300"}>Skills</a>
          </li>

          <li>
            <a href="#projects" className={active === "projects" ? "text-blue-500 font-bold" : "hover:text-gray-300"}>Projects</a>
          </li>

          <li>
            <a href="#contact" className={active === "contact" ? "text-blue-500 font-bold" : "hover:text-gray-300"}>Contact</a>
          </li>

          <li>
            <a
              href="/Rajneesh_Kumar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500"
            >
              Resume
            </a>
          </li>

          <button
            onClick={toggleDarkMode}
            className="bg-gray-700 px-3 py-1 rounded"
          >
            Dark
          </button>

        </ul>

      </div>
    </nav>
  );
};

export default Navbar;