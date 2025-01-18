import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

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
      const response = await fetch("http://127.0.0.1:8000/email/send-email", {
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
        setSubmissionError(errorData.message || "An error occurred. Please try again.");
      }
    } catch (error) {
      setSubmissionError("An error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gray-50">
      {/* Include the existing Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow flex flex-col justify-center items-center p-8">
        <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-8">
          {/* Header Section */}
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-600 mb-8">
            Whether you have a question, feedback, or just want to get involved, we're here to hear from you! Fill out the form below, or reach out directly via email at:{" "}
            <a href="mailto:utux@example.com" className="text-blue-600 underline">
              utux@example.com
            </a>
          </p>

          <p className="text-md text-gray-600 mb-8">
            We love connecting with like-minded individuals. If you want to contribute or get involved in our projects, don't hesitate to send us a message!
          </p>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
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
                className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 text-base"
              />
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Subject"
                className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 text-base"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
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
                className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 text-base"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>

          {/* Error message */}
          {submissionError && (
            <p className="mt-4 text-red-600 text-center">{submissionError}</p>
          )}

          {/* Success message */}
          {successMessage && (
            <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-md text-center">
              {successMessage}
            </div>
          )}
        </div>
      </main>

      {/* Include the existing Footer */}
      <Footer />
    </div>
  );
};

export default Contact;
