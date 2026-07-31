"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Brain,
  Flower2,
  Dumbbell,
  Apple,
  Sunrise,
} from "lucide-react";

const programs = [
  {
    title: "Yoga",
    icon: Heart,
    description: "Improve flexibility, strength, and overall wellness.",
  },
  {
    title: "Meditation",
    icon: Brain,
    description: "Reduce stress and improve mental clarity.",
  },
  {
    title: "Pranayama",
    icon: Flower2,
    description: "Master breathing techniques for better health.",
  },
  {
    title: "Weight Management",
    icon: Dumbbell,
    description: "Healthy lifestyle plans for sustainable weight loss.",
  },
  {
    title: "Nutrition Guidance",
    icon: Apple,
    description: "Balanced diet recommendations for every lifestyle.",
  },
  {
    title: "Lifestyle Wellness",
    icon: Sunrise,
    description: "Create healthy habits for lifelong wellness.",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="py-24 bg-gradient-to-b from-green-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-green-600 font-semibold uppercase tracking-widest text-center">
            Our Programs
          </p>

          <h2 className="text-5xl font-bold text-center mt-4">
            Wellness Programs Designed
            <span className="text-green-600"> For Everyone</span>
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mt-6 text-lg">
            Whether you're beginning your wellness journey or looking to deepen
            your practice, our programs help you build a healthier body, calmer
            mind, and happier life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.04,
                  y: -8,
                }}
                className="bg-white rounded-3xl shadow-xl p-8 border border-green-100 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-green-600" />
                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {program.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {program.description}
                </p>

                <button className="mt-8 text-green-600 font-semibold hover:underline">
                  Learn More →
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}