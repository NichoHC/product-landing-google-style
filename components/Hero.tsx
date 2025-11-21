"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center text-center pt-16 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-4"
        >
          Your product, <span className="bg-clip-text text-transparent bg-gradient-to-r from-googleBlue to-googleGreen">reimagined</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6 text-lg"
        >
          A modern Google-style landing focused on clarity, performance and delightful micro-interactions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex items-center gap-4 justify-center"
        >
          <button className="px-6 py-3 rounded-full text-white bg-googleBlue hover:brightness-95 transition">Get started</button>
          <button className="px-6 py-3 rounded-full border text-gray-700 dark:text-gray-200">Learn more</button>
        </motion.div>

        {/* Hero cards row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div className="card p-4">
            <h4 className="text-sm font-semibold">Speed</h4>
            <p className="text-sm text-gray-500 mt-2">Optimized rendering paths and fast load times.</p>
          </div>
          <div className="card p-4">
            <h4 className="text-sm font-semibold">Design</h4>
            <p className="text-sm text-gray-500 mt-2">Material-inspired components, consistent spacing.</p>
          </div>
          <div className="card p-4">
            <h4 className="text-sm font-semibold">Scale</h4>
            <p className="text-sm text-gray-500 mt-2">Ready for integrations and growth.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
