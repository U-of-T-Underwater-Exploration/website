import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => (
  <div className="relative min-h-screen flex flex-col bg-gray-50">
    {/* Include the existing Header */}
    <Header />

    {/* Main Content */}
    <main className="flex-grow flex flex-col justify-center items-center p-8">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-8">
        {/* Header Section */}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600 mb-8">
          We'd love to hear from you! Fill out the form below, or reach out via email at:{" "}
          <a href="mailto:utux@example.com" className="text-blue-600 underline">
            utux@example.com
          </a>
        </p>

        {/* Contact Form */}
        <form className="space-y-6">
          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Your Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="your-email@example.com"
              className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 text-base"
            />
          </div>

          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              placeholder="Subject"
              className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 text-base"
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="6"
              placeholder="Write your message here..."
              className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 text-base"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </main>

    {/* Include the existing Footer */}
    <Footer />
  </div>
);

export default Contact;
