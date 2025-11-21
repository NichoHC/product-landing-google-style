"use client";
import { motion } from "framer-motion";

const plans = [
  { id: "basic", name: "Basic", price: "$9/mo", features: ["Core features", "Community support"] },
  { id: "pro", name: "Pro", price: "$29/mo", features: ["Everything in Basic", "Advanced analytics", "Priority support"] },
  { id: "enterprise", name: "Enterprise", price: "Contact", features: ["Custom integrations", "SLA & support"] }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16">
      <div className="text-center mb-10">
        <h3 className="text-sm font-semibold text-googleBlue uppercase">Pricing</h3>
        <h2 className="text-3xl font-bold mt-2">Choose your plan</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className={`card p-6 flex flex-col`}
          >
            <h4 className="text-xl font-semibold">{p.name}</h4>
            <div className="mt-4 text-3xl font-bold">{p.price}</div>
            <ul className="mt-4 space-y-2 flex-1">
              {p.features.map((f, idx) => <li key={idx} className="text-sm text-gray-600 dark:text-gray-300">• {f}</li>)}
            </ul>
            <button className="mt-6 px-4 py-2 rounded-lg bg-googleBlue text-white">Choose</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
