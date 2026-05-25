"use client";

import { useState } from "react";

const ComplianceNavigator = () => {

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState("");

  const handleGenerate = async () => {

    setLoading(true);

    setTimeout(() => {

      setResult(`
• Business License Required
• UAE Corporate Tax Applicable
• VAT Registration Required
• Estimated Setup Time: 2–4 Weeks
• Recommended: Finabler-S + Trusteller-S
• Compliance Risk Level: Medium
      `);

      setLoading(false);

    }, 2000);
  };

  return (
    <section
      id="ai"
      className="py-32 px-6 relative overflow-hidden"
    >

      {/* Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm mb-4">
            AI Compliance Engine
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            AI Compliance Navigator
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            Analyze jurisdictions, compliance requirements and
            business execution pathways using AI-powered intelligence.
          </p>

        </div>

        {/* Main Box */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10">

          {/* Inputs */}
          <div className="grid md:grid-cols-3 gap-6">

            <select className="bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none">

              <option>Choose Country</option>
              <option>UAE</option>
              <option>India</option>
              <option>Singapore</option>
              <option>USA</option>

            </select>

            <select className="bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none">

              <option>Choose Industry</option>
              <option>Fintech</option>
              <option>Healthcare</option>
              <option>AI Technology</option>
              <option>Trade</option>

            </select>

            <select className="bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none">

              <option>Choose Business Type</option>
              <option>Startup</option>
              <option>SME</option>
              <option>Enterprise</option>
              <option>Government</option>

            </select>

          </div>

          {/* Button */}
          <button
            onClick={handleGenerate}
            className="mt-8 w-full bg-gradient-to-r from-purple-600 to-orange-500 py-5 rounded-2xl font-semibold hover:scale-[1.01] transition duration-300"
          >
            {loading ? "Analyzing Compliance..." : "Generate AI Compliance Report"}
          </button>

          {/* Results */}
          {result && (

            <div className="mt-10 bg-black/40 border border-white/10 rounded-3xl p-8">

              <h3 className="text-2xl font-bold mb-6">
                AI Compliance Report
              </h3>

              <pre className="whitespace-pre-wrap text-gray-300 leading-relaxed">
                {result}
              </pre>

            </div>

          )}

        </div>

      </div>

    </section>
  );
};

export default ComplianceNavigator;