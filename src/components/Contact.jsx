import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {

      const res = await fetch(
        "https://mern-portfolio-dwmq.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await res.json();

      if (res.ok) {

        setStatus("Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          message: ""
        });

      } else {
        setStatus(data.error || "Something went wrong");
      }

    } catch (error) {
      console.error(error);
      setStatus("Server error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="py-20 bg-gray-100 text-center">

      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto flex flex-col gap-4"
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          className="p-2 border rounded"
          rows="4"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {/* Status Message */}
        {status && (
          <p className="text-green-600 font-medium">
            {status}
          </p>
        )}

      </form>

      {/* Contact Links */}
      <div className="mt-8 space-y-3">

        <p className="flex justify-center items-center gap-2">
          <MdEmail size={20} />
          <a
            href="mailto:rajneeshkumar.mern@gmail.com"
            className="text-blue-600 underline hover:text-blue-800"
          >
            rajneeshkumar.mern@gmail.com
          </a>
        </p>

        <p className="flex justify-center items-center gap-2">
          <FaGithub size={20} />
          <a
            href="https://github.com/rajneeshkumarmern"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            github.com/rajneeshkumarmern
          </a>
        </p>

        <p className="flex justify-center items-center gap-2">
          <FaLinkedin size={20} />
          <a
            href="https://www.linkedin.com/in/rajneeshkumarmern/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            linkedin.com/in/rajneeshkumarmern
          </a>
        </p>

      </div>

    </section>
  );
};

export default Contact;