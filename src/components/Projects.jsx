import React from "react";

const Projects = () => {
  return (
    <section id="projects" className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        <div className="p-6 shadow-lg rounded-lg">
          <h3 className="text-xl font-semibold">Weather App</h3>

          <p className="mt-2 text-gray-600">
            React application that shows real-time weather information using API.
          </p>

          <div className="mt-4 flex justify-center gap-4">
            <a
              href="https://github.com/yourgithub/weather-app"
              className="bg-black text-white px-4 py-2 rounded"
            >
              GitHub
            </a>

            <a
              href="#"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Live Demo
            </a>
          </div>
        </div>

        <div className="p-6 shadow-lg rounded-lg">
          <h3 className="text-xl font-semibold">Movie Search App</h3>

          <p className="mt-2 text-gray-600">
            Movie search application using React and public movie API.
          </p>

          <div className="mt-4 flex justify-center gap-4">
            <a
              href="https://github.com/yourgithub/movie-search"
              className="bg-black text-white px-4 py-2 rounded"
            >
              GitHub
            </a>

            <a
              href="#"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Live Demo
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;