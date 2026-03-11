import React from "react";
import profile from "../assets/rajneesh.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="py-20 bg-gray-100 text-center dark:bg-gray-900 dark:text-white"
    >
      <div className="flex flex-col items-center">

        <img
          src={profile}
          alt="Rajneesh Kumar"
          className="w-40 h-40 rounded-full mb-6 shadow-lg"
        />

        <h1 className="text-4xl font-bold">
          Rajneesh Kumar
        </h1>

        <p className="mt-3 text-xl">
          MERN Stack Developer
        </p>

        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Diploma & B.E in Electronics and Communication Engineering
        </p>

      </div>
    </section>
  );
};

export default Hero;