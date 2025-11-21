"use client";
import { motion } from "framer-motion";

export default function Showcase() {
  return (
    <section id="showcase" className="py-16">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-googleGreen uppercase">Showcase</h3>
          <h2 className="text-2xl md:text-3xl font-bold mt-3">A beautiful product preview</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-3 max-w-xl">A clean product panel with a mock image and key highlights. Replace the mock with screenshots of your own product or integrate a 3D view later.</p>

          <div className="mt-6 flex gap-3">
            <button className="px-5 py-3 rounded-lg bg-googleRed text-white">Try demo</button>
            <button className="px-5 py-3 rounded-lg border">View docs</button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <div className="card p-6">
            <div className="w-full h-64 bg-gradient-to-br from-googleBlue to-googleGreen rounded-lg flex items-center justify-center text-white text-xl">
              {/* Mock device image — replace with screenshot or image */}
              <div className="text-center px-6">
                <h4 className="font-semibold text-2xl">Product UI Mock</h4>
                <p className="mt-2 text-sm opacity-90">Replace with your image or embed a real preview.</p>
              </div>
            </div>
            <div className="mt-4 flex gap-4">
              <div className="flex-1">
                <h5 className="font-medium">Responsiveness</h5>
                <p className="text-sm text-gray-500 mt-1">Looks great on any screen size.</p>
              </div>
              <div className="flex-1">
                <h5 className="font-medium">Animations</h5>
                <p className="text-sm text-gray-500 mt-1">Smooth micro-interactions powered by Framer Motion.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
