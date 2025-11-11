"use client";

import { motion } from "framer-motion";
import { FaBolt, FaVideo, FaShareAlt } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-gray-50 font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 flex flex-col md:flex-row items-center md:justify-between">
          <motion.div
            className="md:w-1/2"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Transform Your Videos Into Stunning Previews
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Generate 30-second preview clips effortlessly. Share faster, grow your audience, and impress your viewers.
            </p>
            <a
              href="/upload"
              className="inline-block bg-white text-purple-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
              Get Started
            </a>
          </motion.div>

          <motion.div
            className="md:w-1/2 mt-12 md:mt-0 flex justify-center"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Hero illustration placeholder */}
            <img
              src="/hero-video-preview.png"
              alt="Video Preview Illustration"
              className="w-full max-w-lg rounded-lg shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16">
          Why Choose VideoPreview
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <motion.div
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer"
            whileHover={{ y: -5 }}
          >
            <div className="text-purple-600 text-4xl mb-4">
              <FaBolt />
            </div>
            <h3 className="text-xl font-semibold mb-2">Fast & Efficient</h3>
            <p className="text-gray-600">
              Generate preview clips in seconds with optimized processing.
            </p>
          </motion.div>

          <motion.div
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer"
            whileHover={{ y: -5 }}
          >
            <div className="text-purple-600 text-4xl mb-4">
              <FaVideo />
            </div>
            <h3 className="text-xl font-semibold mb-2">High Quality</h3>
            <p className="text-gray-600">
              Previews maintain crystal-clear resolution and smooth playback.
            </p>
          </motion.div>

          <motion.div
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer"
            whileHover={{ y: -5 }}
          >
            <div className="text-purple-600 text-4xl mb-4">
              <FaShareAlt />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy to Share</h3>
            <p className="text-gray-600">
              Download or share previews instantly on social media or your site.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-purple-600 text-white py-24 px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Ready to Create Your First Video Preview?
        </motion.h2>
        <a
          href="/upload"
          className="inline-block bg-white text-purple-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition transform hover:scale-105"
        >
          Upload Your Video
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p>&copy; {new Date().getFullYear()} VideoPreview SaaS. All rights reserved.</p>
        <div className="flex justify-center mt-4 gap-6">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
      </footer>
    </div>
  );
}
