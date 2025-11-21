"use client";
import { motion } from "framer-motion";
import features from "@/data/features";

export default function Features() {
  return (
    <section id="features" className="py-16">
      <div className="text-center mb-12">
        <h3 className="text-sm font-semibold text-googleBlue uppercase">Features</h3>
        <h2 className="text-3xl font-bold mt-2">What makes it special</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-3">A set of focused features built for delightful user experiences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className="card p-6"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl bg-gray-100 dark:bg-gray-800">
              <span>{f.icon}</span>
            </div>
            <h4 className="mt-4 font-semibold">{f.title}</h4>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
