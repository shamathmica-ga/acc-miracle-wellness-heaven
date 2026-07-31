"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100">

      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-96 h-96 bg-green-300 rounded-full blur-3xl top-10 left-20"></div>
        <div className="absolute w-96 h-96 bg-yellow-200 rounded-full blur-3xl bottom-10 right-20"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

        <div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            className="text-6xl font-black leading-tight text-gray-900"
          >
            Transform Your
            <span className="text-green-600"> Body, </span>
            Mind &
            <span className="text-green-600"> Life</span>
          </motion.h1>

          <motion.p
            initial={{ opacity:0, y:40 }}
            animate={{ opacity:1, y:0 }}
            transition={{ delay:.3 }}
            className="mt-8 text-lg text-gray-600 leading-8"
          >
            Welcome to ACC Miracle Wellness Heaven,
            where wellness meets community.
            Experience Yoga, Meditation, Natural Healing,
            Lifestyle Coaching and Holistic Wellness
            to transform your everyday life.
          </motion.p>

          <div className="mt-10 flex gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg">
              Join Today
            </button>

            <button className="border border-green-600 text-green-700 px-8 py-4 rounded-full text-lg">
              Explore Programs
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6">

            <div>
              <h2 className="text-4xl font-bold text-green-700">1000+</h2>
              <p>Lives Changed</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-green-700">50+</h2>
              <p>Programs</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-green-700">4.9★</h2>
              <p>Community Rating</p>
            </div>

          </div>

        </div>

        <motion.div
          initial={{ opacity:0, scale:.8 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ delay:.5 }}
          className="relative flex justify-center"
        >

          <img
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900"
            alt="Yoga"
            className="rounded-3xl shadow-2xl w-full max-w-lg"
          />

        </motion.div>

      </div>

    </section>
  );
}