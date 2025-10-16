import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
    agreeNoDeploys: false,
    agreeRespectSpot: false,
    agreeCaffeine: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if all agreements are checked
    if (
      !formData.agreeNoDeploys ||
      !formData.agreeRespectSpot ||
      !formData.agreeCaffeine
    ) {
      alert("You must agree to all terms of the Roommate Agreement v4.0!");
      return;
    }

    // Handle form submission (console.log for now)
    console.log("Roommate Agreement Proposal Submitted:", formData);
    alert("Proposal submitted! Subject to Roommate Agreement v4.0 approval.");

    // Reset form
    setFormData({
      name: "",
      contact: "",
      message: "",
      agreeNoDeploys: false,
      agreeRespectSpot: false,
      agreeCaffeine: false,
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
      {/* Main Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-orbitron text-bbtYellow text-center mb-8"
      >
        📜 Propose a Collaboration
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-center text-white/80 mb-12 max-w-2xl mx-auto"
      >
        Subject to{" "}
        <span className="text-bbtYellow font-semibold">
          Roommate Agreement v4.0
        </span>
      </motion.p>

      {/* Form Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >

          <div className="card bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-8">
            <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
              {/* Name Field */}
              <label className="grid gap-2">
                <span className="text-sm text-white/70 font-semibold">
                  Principal Investigator <span className="text-bbtRed">*</span>
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="rounded-lg border border-white/10 bg-white/5 p-3 focus:border-bbtYellow focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </label>

              {/* Contact Field */}
              <label className="grid gap-2">
                <span className="text-sm text-white/70 font-semibold">
                  Contact <span className="text-bbtRed">*</span>
                </span>
                <input
                  type="email"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="rounded-lg border border-white/10 bg-white/5 p-3 focus:border-bbtYellow focus:outline-none transition-colors"
                  placeholder="Email or LinkedIn"
                />
              </label>

              {/* Message Field */}
              <label className="col-span-full grid gap-2">
                <span className="text-sm text-white/70 font-semibold">
                  Research Proposal <span className="text-bbtRed">*</span>
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="rounded-lg border border-white/10 bg-white/5 p-3 focus:border-bbtYellow focus:outline-none transition-colors"
                  placeholder="Tell me about your project, problem, or collaboration idea…"
                />
              </label>

              {/* Roommate Agreement Checkboxes */}
              <div className="col-span-full border-t border-gray-700 pt-6">
                <h4 className="text-lg font-orbitron font-bold text-bbtYellow mb-4">
                  Terms of Agreement
                </h4>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="agreeNoDeploys"
                      checked={formData.agreeNoDeploys}
                      onChange={handleChange}
                      className="mt-1 w-5 h-5 rounded border-gray-600 text-bbtYellow focus:ring-bbtYellow focus:ring-2"
                    />
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                      No late-night deploys after 10 PM (exceptions for critical
                      bugs only)
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="agreeRespectSpot"
                      checked={formData.agreeRespectSpot}
                      onChange={handleChange}
                      className="mt-1 w-5 h-5 rounded border-gray-600 text-bbtYellow focus:ring-bbtYellow focus:ring-2"
                    />
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                      Must respect my designated workspace (Sheldon's spot
                      principle applies)
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="agreeCaffeine"
                      checked={formData.agreeCaffeine}
                      onChange={handleChange}
                      className="mt-1 w-5 h-5 rounded border-gray-600 text-bbtYellow focus:ring-bbtYellow focus:ring-2"
                    />
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                      Provide adequate caffeine during collaboration sessions
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="col-span-full">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn bg-bbtYellow text-gray-900 font-bold hover:bg-bbtYellow/90 px-8 py-3 rounded-lg transition-all w-full sm:w-auto"
                >
                  📨 Submit to Lab Server
                </motion.button>
              </div>

              {/* Footer Note */}
              <div className="col-span-full text-xs text-gray-500 italic border-l-2 border-bbtYellow/30 pl-4 mt-4">
                <p>
                  &ldquo;All collaboration proposals must adhere to the strict
                  protocols outlined in the Roommate Agreement. Violations will
                  result in immediate termination of partnership and a strongly
                  worded complaint.&rdquo;
                </p>
                <p className="mt-1 text-gray-600">
                  — Dr. Sheldon Cooper, Lead Scientist
                </p>
              </div>
            </form>
          </div>
      </motion.div>
    </div>
  );
}
