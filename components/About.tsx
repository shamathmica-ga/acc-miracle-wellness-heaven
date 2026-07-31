"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Leaf, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-gradient-to-b from-white to-green-50"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-green-600 font-semibold uppercase tracking-widest">
            About Us
          </p>

          <h2 className="text-5xl font-bold mt-4 leading-tight">
            Welcome to
            <span className="text-green-600">
              {" "}ACC Miracle Wellness Heaven
            </span>
          </h2>

          <p className="mt-8 text-gray-600 leading-8 text-lg">
            Our mission is to help people achieve complete physical, mental,
            and spiritual wellness through yoga, meditation, natural healing,
            healthy habits, and a supportive community.
          </p>

          <p className="mt-6 text-gray-600 leading-8">
            We believe wellness is not a destination—it's a lifelong journey.
            Every session is designed to inspire, heal, and empower individuals
            to live healthier and happier lives.
          </p>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid gap-6"
        >
          <div className="rounded-3xl bg-white shadow-xl p-8">
            <Leaf className="text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-bold text-2xl">Natural Healing</h3>
            <p className="mt-3 text-gray-600">
              Holistic wellness practices that help restore balance naturally.
            </p>
          </div>

          <div className="rounded-3xl bg-white shadow-xl p-8">
            <HeartHandshake className="text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-bold text-2xl">Community Support</h3>
            <p className="mt-3 text-gray-600">
              Grow with like-minded people on the same wellness journey.
            </p>
          </div>

          <div className="rounded-3xl bg-white shadow-xl p-8">
            <Sparkles className="text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-bold text-2xl">Mind • Body • Soul</h3>
            <p className="mt-3 text-gray-600">
              A balanced lifestyle through yoga, meditation, nutrition, and
              mindfulness.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}