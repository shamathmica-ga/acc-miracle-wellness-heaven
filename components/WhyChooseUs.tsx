"use client";

import { motion } from "framer-motion";
import {
  Users,
  HeartHandshake,
  ShieldCheck,
  CalendarDays,
  Leaf,
  Sparkles,
} from "lucide-react";

const features = [
  {
    title: "Expert Guidance",
    icon: Users,
    description:
      "Learn from experienced wellness mentors dedicated to your growth.",
  },
  {
    title: "Supportive Community",
    icon: HeartHandshake,
    description:
      "Become part of a positive and motivating wellness family.",
  },
  {
    title: "Natural Healing",
    icon: Leaf,
    description:
      "Experience holistic wellness through yoga, meditation and healthy living.",
  },
  {
    title: "Trusted Foundation",
    icon: ShieldCheck,
    description:
      "A safe, welcoming space focused on long-term wellbeing.",
  },
  {
    title: "Regular Sessions",
    icon: CalendarDays,
    description:
      "Participate in live classes, workshops and wellness events.",
  },
  {
    title: "Complete Transformation",
    icon: Sparkles,
    description:
      "Improve your physical, mental and emotional wellbeing together.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-green-600 uppercase tracking-widest font-semibold">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-bold mt-4">
            More Than Yoga,
            <span className="text-green-600"> A Better Lifestyle</span>
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
            We help individuals build healthy habits through expert guidance,
            community support, and holistic wellness practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  y: -8,
                }}
                className="rounded-3xl bg-gradient-to-br from-green-50 to-white border border-green-100 shadow-lg p-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-green-600 flex items-center justify-center">
                  <Icon className="text-white w-8 h-8" />
                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {feature.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}