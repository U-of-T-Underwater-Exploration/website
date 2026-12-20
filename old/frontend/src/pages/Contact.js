import React, { useState } from "react";
import { Helmet } from "react-helmet";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import config from "../config";

const Contact = () => {
  // State to manage form inputs
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); // State for success message

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionError("");
    setSuccessMessage(""); // Reset success message

    const formData = {
      email,
      subject: title,
      body: message,
    };

    try {
      const response = await fetch(config.API_URL + "/email/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage("Your message has been sent successfully!"); // Set success message
        setEmail("");
        setTitle("");
        setMessage("");
        setTimeout(() => {
          setSuccessMessage(""); // Hide success message after 3 seconds
        }, 3000);
      } else {
        const errorData = await response.json();
        setSubmissionError(
          errorData.message || "An error occurred. Please try again."
        );
      }
    } catch (error) {
      setSubmissionError(
        "An error occurred. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#111827]">
      <Helmet>
        <title>UTUX - Contact</title>
      </Helmet>
      {/* Include the existing Header */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow flex justify-center items-center p-8 pt-20">
        {/* Contact Section */}
        <div className="w-full max-w-7xl flex bg-transparent rounded-lg overflow-hidden">
          {/* Left Card (Text) */}
          <div className="w-1/2 p-8 flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold text-white mb-6 text-center">
              <strong>Contact Us</strong>
            </h1>
            <p className="text-lg text-white mb-4 text-center">
              We're excited to hear from you! Whether you have a question,
              suggestion, or want to get involved, fill out the form on the
              right or reach out directly at{" "}
              <a
                href="mailto:contact@utux.ca"
                className="text-blue-400 hover:underline"
              >
                contact@utux.ca
              </a>
              .
            </p>
            <p className="text-md text-white mb-6 text-center">
              If you're passionate about our mission and want to contribute,
              don't hesitate to send us a message. We love collaborating with
              new people!
            </p>
          </div>

          {/* Vertical Divider */}
          <div
            className="w-px bg-gray-300 mx-5 my-4 h-auto"
            style={{ minHeight: "calc(100% - 2rem)" }}
          ></div>

          {/* Right Card (Form) */}
          <div className="w-1/2 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-lg font-medium text-white"
                >
                  Your Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your-email@example.com"
                  className="mt-3 block w-full rounded-lg border-gray-300 shadow-md focus:ring-2 focus:ring-blue-500 p-4 text-base"
                />
              </div>

              {/* Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-lg font-medium text-white"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Message Subject"
                  className="mt-3 block w-full rounded-lg border-gray-300 shadow-md focus:ring-2 focus:ring-blue-500 p-4 text-base"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-lg font-medium text-white"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-3 block w-full rounded-lg border-gray-300 shadow-md focus:ring-2 focus:ring-blue-500 p-4 text-base"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-semibold py-4 px-8 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>

            {/* Error message */}
            {submissionError && (
              <p className="mt-4 text-red-600 text-center font-semibold">
                {submissionError}
              </p>
            )}

            {/* Success message */}
            {successMessage && (
              <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-md text-center font-semibold">
                {successMessage}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Include the existing Footer */}
      <Footer />
    </div>
  );
};

export default Contact;
