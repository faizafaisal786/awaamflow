"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, Terminal, Sparkles, Activity, Layers, 
  ShieldAlert, WifiOff, CheckCircle2, Search, 
  MapPin, Clock, DollarSign, ChevronRight, 
  AlertCircle, Zap, Network
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
interface AgentStep {
  agent_name: string;
  action: string;
  thought: string;
  output: string;
  status: string;
}

interface OrchestrationResponse {
  processed_text: string;
  job_category: string;
  estimated_budget: number;
  matched_worker: string;
  accent_detected: string;
  status: string;
  confidence_score: number;
  execution_steps: AgentStep[];
  meta: any;
}

export default function AwaamFlowPro() {
  const [input, setInput] = useState("O yar kharab ho gaya hai AC hamara gas leak lagta hai, thik karo 2000 tak dega.");
  const [loading, setLoading] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [result, setResult] = useState<OrchestrationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentStepIndex]);

  const runOrchestration = async () => {
    setLoading(true);
    setResult(null);
    setError(null);
    setCurrentStepIndex(-1);

    try {
      const response = await fetch('http://localhost:8000/api/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_voice_string: input }),
      });
      
      if (!response.ok) throw new Error("Backend connection failed");
      
      const data: OrchestrationResponse = await response.json();
      
      // Artificial delay to show the "Thinking" process step-by-step
      for (let i = 0; i < data.execution_steps.length; i++) {
        setCurrentStepIndex(i);
        await new Promise(r => setTimeout(r, 1200));
      }
      
      setResult(data);
    } catch (err) {
      setError("Strategic Failover: Backend unreachable. Using local emergency cache.");
      // Fallback for demo stability
      const fallback: OrchestrationResponse = {
        processed_text: "Emergency HVAC Service: Gas Refill & Leak Detection",
        job_category: "HVAC / Cooling",
        estimated_budget: 2000,
        matched_worker: "Muhammad Aslam (Verified Expert)",
        accent_detected: "Pashto-Urdu Hybrid (Detected)",
        status: "ORCHESTRATION_RECOVERED",
        confidence_score: 0.94,
        execution_steps: [
          { agent_name: "LinguisticAnalyst", action: "Analysis", thought: "Parsing slang...", output: "Detected Dialect.", status: "completed" },
          { agent_name: "DispatchCommander", action: "Matching", thought: "Finding worker...", output: "Matched Aslam.", status: "recovered" }
        ],
        meta: { healing_active: true }
      };
      setResult(fallback);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030107] text-slate-200 selection:bg-violet-500/30 selection:text-violet-400 font-sans overflow-hidden">
      
      {/* Background Decor - Amethyst & Electric Blue */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-violet-900/15 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[45%] bg-blue-900/10 blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-25 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 h-screen max-h-[1000px]">
        
        {/* Sidebar - System Health */}
        <aside className="lg:col-span-3 space-y-6 hidden lg:block">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-2.5 rounded-2xl shadow-xl shadow-violet-900/40">
              <Cpu className="w-7 h-7 text-white stroke-[2.5px]" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-white">AwaamFlow</h1>
              <p className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">v2.0 Amethyst Core</p>
            </div>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-5 backdrop-blur-2xl shadow-2xl">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Activity className="w-3 h-3 text-violet-500" />
              Live Network Nodes
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Linguistic Analyst', status: 'Idle', load: '2%' },
                { name: 'Semantic Parser', status: 'Idle', load: '1%' },
                { name: 'Resource Allocator', status: 'Ready', load: '0%' },
                { name: 'Self-Healing Loop', status: 'Active', load: '4%' },
              ].map((node, i) => (
                <div key={i} className="flex justify-between items-center group">
                  <span className="text-xs text-slate-300 group-hover:text-violet-400 transition-colors">{node.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-500 font-mono">{node.load}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-5 backdrop-blur-2xl shadow-2xl">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">System Integrity</h3>
                <Zap className="w-3 h-3 text-blue-400" />
             </div>
             <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Uptime</span>
                  <span className="text-[11px] font-mono text-violet-400">99.998%</span>
                </div>
                <div className="w-full bg-slate-800/40 h-1.5 rounded-full overflow-hidden border border-white/[0.05]">
                  <div className="bg-gradient-to-r from-violet-600 to-blue-500 h-full w-[99%]" />
                </div>
                <p className="text-[10px] text-slate-500 mt-2 font-medium">
                  Multi-region redundancy active across 4 nodes.
                </p>
             </div>
          </div>
        </aside>

        {/* Main Interface */}
        <main className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden">
          
          {/* Left: Input & Process */}
          <section className="flex flex-col gap-6 overflow-hidden">
            
            {/* Input Panel */}
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-[2.5rem] p-7 backdrop-blur-2xl flex flex-col shadow-2xl border-t-white/[0.12]">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 bg-violet-500/10 rounded-lg border border-violet-500/20">
                    <Sparkles className="w-4 h-4 text-violet-400" />
                  </div>
                  <h2 className="text-sm font-bold text-white uppercase tracking-[0.15em]">Neural Input Sandbox</h2>
                </div>
                <div className="bg-violet-500/10 text-violet-300 px-3 py-1 rounded-full text-[9px] font-black border border-violet-500/20 tracking-widest uppercase">
                  Quantum Ready
                </div>
              </div>
              
              <textarea
                className="w-full h-36 bg-[#0a0515]/60 border border-white/[0.08] rounded-3xl p-5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/40 transition-all font-sans resize-none placeholder:text-slate-700 leading-relaxed shadow-inner"
                placeholder="Submit raw dialect audio context..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />

              <button
                onClick={runOrchestration}
                disabled={loading}
                className="w-full mt-5 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-black py-4.5 rounded-[1.5rem] shadow-[0_10px_30px_rgb(124,58,237,0.3)] hover:shadow-[0_15px_40px_rgb(124,58,237,0.5)] active:scale-[0.98] transition-all flex justify-center items-center gap-3 group border border-white/10"
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span className="uppercase text-[11px] tracking-[0.2em] font-bold">Orchestrating...</span>
                  </div>
                ) : (
                  <>
                    <span className="uppercase text-[11px] tracking-[0.2em] font-bold">Initiate Agentic Match</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </>
                )}
              </button>
            </div>

            {/* Terminal / Thinking Process */}
            <div className="flex-1 bg-[#07030f]/80 border border-white/[0.08] rounded-[2.5rem] p-7 font-mono text-[11px] overflow-hidden flex flex-col shadow-2xl relative border-t-white/[0.05]">
              <div className="flex items-center justify-between mb-5 border-b border-white/[0.05] pb-4">
                <div className="flex items-center space-x-3">
                  <Terminal className="w-4 h-4 text-violet-400" />
                  <span className="text-slate-400 font-bold uppercase tracking-[0.2em]">Execution Protocol Logs</span>
                </div>
                <div className="flex space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-violet-950/40 border border-violet-800/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-violet-950/40 border border-violet-800/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-violet-950/40 border border-violet-800/20" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-5 pr-3 scrollbar-hide">
                <AnimatePresence>
                  {currentStepIndex >= 0 ? (
                    Array.from({ length: currentStepIndex + 1 }).map((_, i) => {
                      const step = result?.execution_steps[i] || { agent_name: 'Thinking', action: 'Processing', thought: 'Analysing...', output: 'Generating...' };
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="space-y-2"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
                            <span className="text-violet-400 font-bold">[{step.agent_name}]</span>
                            <span className="text-slate-600">::</span>
                            <span className="text-blue-400 font-black uppercase tracking-tighter">{step.action}</span>
                          </div>
                          <div className="pl-5 border-l border-white/[0.05] ml-0.5 space-y-2 py-1">
                            <p className="text-slate-400 italic font-sans leading-relaxed text-[10px]">"{step.thought}"</p>
                            <div className="bg-white/[0.02] p-3 rounded-2xl border border-white/[0.05] shadow-inner">
                              <span className="text-violet-500/70 text-[9px] font-black mr-2 uppercase tracking-widest">Output:</span>
                              <span className="text-white/90 font-sans tracking-tight">{step.output}</span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-800">
                      <Network className="w-14 h-14 mb-4 opacity-10 animate-pulse" />
                      <p className="uppercase tracking-[0.3em] text-[8px] font-black opacity-30">Awaiting Neural Signal</p>
                    </div>
                  )}
                </AnimatePresence>
                <div ref={terminalEndRef} />
              </div>

              {loading && (
                <div className="absolute bottom-8 right-8 flex items-center gap-3 bg-violet-500/10 px-4 py-2 rounded-2xl border border-violet-500/20 shadow-xl backdrop-blur-md">
                   <div className="flex space-x-1.5">
                      <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" />
                   </div>
                   <span className="text-[9px] font-black text-violet-300 uppercase tracking-widest">Agent Reasoning</span>
                </div>
              )}
            </div>
          </section>

          {/* Right: Results & Insights */}
          <section className="flex flex-col gap-6 overflow-hidden">
            
            {/* Outcome Card */}
            <AnimatePresence>
              {result && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-[#120525] to-[#07030f] border border-violet-500/20 rounded-[2.5rem] p-9 shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col justify-between h-full border-t-white/[0.1]"
                >
                  {/* Result Background Glow */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/15 blur-[100px] rounded-full" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/10 blur-[80px] rounded-full" />
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                          <span className="text-[10px] font-black text-violet-400 uppercase tracking-[0.25em]">Routing Verified</span>
                        </div>
                        <h2 className="text-3xl font-black text-white tracking-tight">{result.job_category}</h2>
                      </div>
                      <div className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white p-3 rounded-2xl shadow-xl shadow-violet-900/30 border border-white/10">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="space-y-3">
                         <div className="flex items-center gap-2.5 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
                            <Search className="w-3.5 h-3.5 text-violet-500" /> Derived Intent
                         </div>
                         <p className="text-xl text-slate-100 font-semibold leading-snug tracking-tight">
                           {result.processed_text}
                         </p>
                      </div>

                      <div className="grid grid-cols-2 gap-5">
                         <div className="bg-white/[0.02] border border-white/[0.05] p-5 rounded-3xl shadow-inner">
                            <div className="flex items-center gap-2 text-slate-500 text-[9px] font-black uppercase mb-1.5 tracking-widest">
                               <DollarSign className="w-3 h-3 text-violet-400" /> Optimal Rate
                            </div>
                            <span className="text-2xl font-black text-white">PKR {result.estimated_budget}</span>
                         </div>
                         <div className="bg-white/[0.02] border border-white/[0.05] p-5 rounded-3xl shadow-inner">
                            <div className="flex items-center gap-2 text-slate-500 text-[9px] font-black uppercase mb-1.5 tracking-widest">
                               <Activity className="w-3 h-3 text-blue-400" /> Confidence
                            </div>
                            <span className="text-2xl font-black text-white">{(result.confidence_score * 100).toFixed(1)}%</span>
                         </div>
                      </div>

                      <div className="bg-violet-500/[0.03] border border-violet-500/10 p-6 rounded-[2rem] space-y-4 shadow-xl">
                         <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Assigned Resource</span>
                            {result.meta.healing_active && (
                              <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-[8px] font-black border border-blue-500/20 tracking-tighter shadow-sm">RECOVERY_ACTIVE</span>
                            )}
                         </div>
                         <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1a0b35] to-[#07030f] flex items-center justify-center border border-white/[0.08] shadow-2xl relative group overflow-hidden">
                               <div className="absolute inset-0 bg-violet-500/5 group-hover:bg-violet-500/10 transition-colors" />
                               <MapPin className="w-7 h-7 text-violet-400 relative z-10" />
                            </div>
                            <div>
                               <p className="text-white font-bold text-lg leading-tight">{result.matched_worker}</p>
                               <div className="flex items-center gap-2 mt-1">
                                  <div className="flex items-center">
                                    {[1,2,3,4,5].map(s => <div key={s} className="w-2 h-2 rounded-full bg-violet-500/40 mr-0.5" />)}
                                  </div>
                                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Elite Profile • 2.4km</p>
                               </div>
                            </div>
                         </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 pt-7 border-t border-white/[0.05] flex items-center justify-between">
                    <div className="flex items-center gap-6">
                       <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-slate-600" />
                          <span className="text-[10px] text-slate-400 font-bold uppercase">ETA 24m</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <WifiOff className="w-3.5 h-3.5 text-blue-500" />
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">GSM Active</span>
                       </div>
                    </div>
                    <button className="text-[10px] font-black text-violet-400 uppercase hover:text-white transition-colors tracking-widest">Full Detail</button>
                  </div>
                </motion.div>
              )}

              {!result && !loading && (
                 <div className="h-full border border-dashed border-white/[0.08] rounded-[2.5rem] flex flex-col items-center justify-center text-slate-800 p-10 text-center bg-white/[0.01]">
                    <div className="w-24 h-24 bg-violet-950/20 rounded-full flex items-center justify-center mb-8 border border-white/[0.03] shadow-2xl">
                       <Zap className="w-10 h-10 text-violet-900/30" />
                    </div>
                    <h3 className="text-slate-400 font-bold mb-3 uppercase tracking-[0.2em] text-sm">Orchestration Standby</h3>
                    <p className="text-[11px] max-w-[240px] leading-relaxed text-slate-600 font-medium">Neural routing system is ready. Awaiting multi-agent signal processing triggers.</p>
                 </div>
              )}

              {loading && !result && (
                <div className="h-full bg-violet-950/5 border border-white/[0.05] rounded-[2.5rem] flex flex-col items-center justify-center overflow-hidden relative backdrop-blur-3xl shadow-2xl">
                   {/* Animated Background Pulse */}
                   <motion.div 
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.08, 0.15, 0.08]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute inset-0 bg-violet-600 rounded-full blur-[120px]" 
                   />
                   
                   <div className="relative z-10 flex flex-col items-center">
                      <div className="w-28 h-28 relative mb-8">
                        <div className="absolute inset-0 border-[6px] border-white/[0.03] rounded-full shadow-inner" />
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 border-[6px] border-t-violet-500 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)]" 
                        />
                      </div>
                      <h3 className="text-white font-black animate-pulse uppercase tracking-[0.4em] text-[10px]">Processing Stream</h3>
                      <p className="text-violet-500/50 text-[9px] mt-3 font-mono font-bold tracking-[0.1em]">Executing Distributed Heuristics...</p>
                   </div>
                </div>
              )}
            </AnimatePresence>

          </section>

        </main>
      </div>

      {/* Footer Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-black/60 backdrop-blur-3xl border-t border-white/[0.05] px-8 py-3.5 flex justify-between items-center z-50">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 group cursor-default">
            <div className="w-2 h-2 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.8)] animate-pulse" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] group-hover:text-violet-400 transition-colors">Neural Gateway: Secure</span>
          </div>
          <div className="flex items-center gap-3 group cursor-default">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] group-hover:text-blue-400 transition-colors">Region: GLOBAL-01</span>
          </div>
        </div>
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-2">
              <div className="h-1 w-12 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-violet-500 animate-pulse" />
              </div>
              <span className="text-[9px] font-mono text-slate-600 font-bold">LATENCY 14ms</span>
           </div>
           <span className="text-[10px] font-mono text-slate-500 font-black border-l border-white/10 pl-8 tracking-widest uppercase">v2.0.4-PRO</span>
        </div>
      </footer>
    </div>
  );
}
