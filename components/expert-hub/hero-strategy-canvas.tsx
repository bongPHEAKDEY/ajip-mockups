"use client";

import { motion } from "motion/react";
import { ArrowRight, Sparkles, Target, Zap, Loader2, AlertCircle } from "lucide-react";
import { useState } from "react";

interface StrategyPhase {
  month: string;
  title: string;
  description: string;
  expertRole: string;
  color: "purple" | "blue" | "slate";
}

interface Strategy {
  phases: StrategyPhase[];
  summary: string;
}

export function HeroStrategyCanvas() {
  const [bottleneck, setBottleneck] = useState("");
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState<Strategy | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateStrategy = async () => {
    if (!bottleneck.trim()) return;

    setLoading(true);
    setError(null);
    setStrategy(null);

    try {
      const response = await fetch("/api/expert-hub/strategy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bottleneck }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.error || "Failed to generate strategy. Please try again.");
        return;
      }

      setStrategy(data as Strategy);
    } catch (err) {
      console.error("AI Strategy Error:", err);
      setError("Failed to generate strategy. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Input */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-sm font-bold mb-6 border border-purple-500/20">
              <Sparkles className="w-4 h-4" />
              <span>AI Strategy Architect</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
              Don&apos;t just hire. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Execute a Plan.</span>
            </h2>
            
            <p className="text-xl text-slate-400 mb-8">
              Unsure where to start? Describe your business challenge, and our AI will generate a 3-month execution roadmap with the exact fractional roles you need.
            </p>

            {/* Command Bar */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <div className="relative bg-slate-800 rounded-2xl p-2 shadow-2xl ring-1 ring-white/10 flex items-center">
                <div className="p-4 text-purple-400">
                  <Target className="w-6 h-6" />
                </div>
                <input
                  type="text"
                  value={bottleneck}
                  onChange={(e) => setBottleneck(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && generateStrategy()}
                  placeholder="e.g., 'High churn rate in my SaaS product...'"
                  className="flex-1 bg-transparent border-none outline-none text-lg text-white placeholder:text-slate-500"
                  disabled={loading}
                />
                <button
                  onClick={generateStrategy}
                  disabled={loading || !bottleneck.trim()}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:text-slate-400 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-purple-500/25 whitespace-nowrap"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      <span>Generate Plan</span>
                    </>
                  )}
                </button>
              </div>
              {error && (
                <div className="absolute -bottom-8 left-0 text-red-400 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Visualization */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 h-20 bottom-0" />
            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-xl">
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${loading ? "bg-yellow-500" : "bg-green-500"} animate-pulse`} />
                  {loading ? "Analyzing Strategy..." : "Live Strategy Sketch"}
                </h3>
                <span className="text-xs font-mono text-slate-400">AI AGENT {loading ? "THINKING" : "ACTIVE"}</span>
              </div>
              
              <div className="space-y-6">
                {strategy ? (
                  strategy.phases.map((phase, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.2 }}
                      className={`flex gap-4 ${index > 0 ? "opacity-90" : ""}`}
                    >
                      <div className="w-24 pt-2 text-right font-mono text-sm text-slate-400">{phase.month}</div>
                      <div className={`flex-1 rounded-xl p-4 border relative overflow-hidden
                        ${phase.color === "purple" ? "bg-purple-900/20 border-purple-800/50" : ""}
                        ${phase.color === "blue" ? "bg-blue-900/20 border-blue-800/50" : ""}
                        ${phase.color === "slate" ? "bg-slate-800/50 border-slate-700 border-dashed" : ""}
                      `}>
                        {phase.color !== "slate" && (
                          <div className={`absolute left-0 top-0 bottom-0 w-1 ${phase.color === "purple" ? "bg-purple-500" : "bg-blue-500"}`} />
                        )}
                        <h4 className="font-bold text-white mb-1">{phase.title}</h4>
                        <p className="text-sm text-slate-400">{phase.description}</p>
                        <div className="mt-3 flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-700" />
                          <span className={`text-xs font-medium ${
                            phase.color === "purple" ? "text-purple-400" :
                            phase.color === "blue" ? "text-blue-400" :
                            "text-slate-400"
                          }`}>{phase.expertRole}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  // Default / Placeholder State
                  <>
                    {/* Month 1 */}
                    <div className="flex gap-4">
                      <div className="w-24 pt-2 text-right font-mono text-sm text-slate-400">Month 1</div>
                      <div className="flex-1 bg-purple-900/20 rounded-xl p-4 border border-purple-800/50 relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500" />
                        <h4 className="font-bold text-white mb-1">Diagnostic & Quick Wins</h4>
                        <p className="text-sm text-slate-400">Financial Health Audit + Sales Script Overhaul</p>
                        <div className="mt-3 flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-700" />
                          <span className="text-xs font-medium text-purple-400">Fractional CFO</span>
                        </div>
                      </div>
                    </div>

                    {/* Month 2 */}
                    <div className="flex gap-4 opacity-75">
                      <div className="w-24 pt-2 text-right font-mono text-sm text-slate-400">Month 2</div>
                      <div className="flex-1 bg-blue-900/20 rounded-xl p-4 border border-blue-800/50 relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />
                        <h4 className="font-bold text-white mb-1">Process Automation</h4>
                        <p className="text-sm text-slate-400">Implement CRM & Inventory Tracking</p>
                        <div className="mt-3 flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-700" />
                          <span className="text-xs font-medium text-blue-400">Ops Expert + 2 Interns</span>
                        </div>
                      </div>
                    </div>

                    {/* Month 3 */}
                    <div className="flex gap-4 opacity-50">
                      <div className="w-24 pt-2 text-right font-mono text-sm text-slate-400">Month 3</div>
                      <div className="flex-1 bg-slate-800/50 rounded-xl p-4 border border-slate-700 relative overflow-hidden border-dashed">
                        <h4 className="font-bold text-white mb-1">Scale & Handover</h4>
                        <p className="text-sm text-slate-400">Training Manuals & KPI Dashboards</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
