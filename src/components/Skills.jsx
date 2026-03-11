import React from "react";

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="flex flex-wrap justify-center gap-6">
        <span className="bg-white px-4 py-2 shadow rounded">HTML</span>
        <span className="bg-white px-4 py-2 shadow rounded">CSS</span>
        <span className="bg-white px-4 py-2 shadow rounded">JavaScript</span>
        <span className="bg-white px-4 py-2 shadow rounded">React</span>
        <span className="bg-white px-4 py-2 shadow rounded">Node.js</span>
        <span className="bg-white px-4 py-2 shadow rounded">Express</span>
        <span className="bg-white px-4 py-2 shadow rounded">MongoDB</span>
        <span className="bg-white px-4 py-2 shadow rounded">Git</span>
      </div>
    </section>
  );
};

export default Skills;