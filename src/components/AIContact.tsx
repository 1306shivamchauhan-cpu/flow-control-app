import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Send, 
  Play, 
  Lock 
} from "lucide-react";
import GradientText from "./GradientText";

export default function AIContact() {
  // Demo request form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [icpRole, setIcpRole] = useState("Software Engineer");
  const [useCase, setUseCase] = useState("Procrastination mitigation");
  const [demoSuccess, setDemoSuccess] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Newsletter states
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);

  const handleBookDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setBookingLoading(true);
    setTimeout(() => {
      setBookingLoading(false);
      setDemoSuccess(true);
    }, 1200);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;

    setNewsSuccess(true);
    setNewsEmail("");
  };

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Connect with FlowMind AI
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
          Request Demo &{" "}
          <GradientText
            colors={["#a5b4fc", "#c084fc", "#6366f1"]}
            animationSpeed={6}
            showBorder={false}
            className="inline font-black"
          >
            Focal Assessment
          </GradientText>
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl mx-auto">
          Schedule a live 15-minute deconstruction workshop with our neuro-ergonomics engineers or register your squad.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Booking Form */}
        <div className="lg:col-span-7 bg-gradient-to-br from-[#0c0a2a]/40 to-black border border-indigo-950 rounded-3xl p-6 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-600/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="border-b border-indigo-950 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" />
              Schedule 1-on-1 Cognitive ROI Assessment
            </h3>
            <p className="text-xs text-slate-400 font-light mt-1">
              Select your availability slot and profile. Our specialists will formulate a customized deconstruction roadmap live.
            </p>
          </div>

          {demoSuccess ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl space-y-4 text-center animate-fadeIn">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Assessment Request Confirmed!
                </h4>
                <p className="text-xs text-slate-300 font-light max-w-md mx-auto">
                  Thank you, <strong>{fullName}</strong>. We have allocated a 15-minute slot on our calendar and dispatched booking instructions to <strong>{email}</strong>.
                </p>
              </div>
              <div className="bg-black/40 border border-indigo-950 p-3.5 rounded-xl text-xs text-slate-400 leading-normal max-w-md mx-auto font-light">
                <strong>Workshop Goal Outline:</strong> &quot;Formulate dynamic deconstruction stubs for your current focus challenges in {useCase}.&quot;
              </div>
              <button
                onClick={() => {
                  setDemoSuccess(false);
                  setFullName("");
                  setEmail("");
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-4 rounded-xl transition"
              >
                Schedule Another Assessment
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookDemo} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Jordan Vance"
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 placeholder-slate-600 font-light"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Professional Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. jordan@linearlabs.io"
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 placeholder-slate-600 font-light"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Professional Role</label>
                  <select
                    value={icpRole}
                    onChange={(e) => setIcpRole(e.target.value)}
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 font-light"
                  >
                    <option value="Software Engineer">Software Engineer / Architect</option>
                    <option value="Product Manager">Principal Product Manager</option>
                    <option value="Legal Partner">Legal Counsel & Partner</option>
                    <option value="Academic Scholar">Academic Scholar / Researcher</option>
                    <option value="Creative Director">Creative & Content Lead</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Main Cognitive Goal</label>
                  <select
                    value={useCase}
                    onChange={(e) => setUseCase(e.target.value)}
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 font-light"
                  >
                    <option value="Procrastination mitigation">Procrastination mitigation</option>
                    <option value="Fatigue shield parameters">Dynamic Fatigue shields</option>
                    <option value="Deadline rescue adaptivity">Deadline Rescue & overrides</option>
                    <option value="Multi-user group metrics">Squad multi-user telemetry</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-indigo-950/20 border border-indigo-900/40 rounded-xl flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-400 leading-normal font-light">
                  Your registration information is handled under SOC2 Type II encryptions. We never sell, lease, or distribute email registries to external marketers.
                </p>
              </div>

              <button
                type="submit"
                disabled={bookingLoading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs py-3.5 px-4 rounded-xl transition flex items-center justify-center gap-2"
              >
                {bookingLoading ? (
                  <>Scheduling Assessment...</>
                ) : (
                  <>
                    Confirm Workshop Slot
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Support Channels & Newsletter */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Support Channels Card */}
          <div className="bg-[#05040a] border border-indigo-950 rounded-3xl p-6 space-y-5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              FlowMind Support Channels
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-950/40 border border-indigo-900/50 rounded-xl text-indigo-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Enterprise Support</h4>
                  <p className="text-[11px] text-slate-400 font-light leading-normal">
                    Direct access to support engineers. SLA-backed responses.
                  </p>
                  <span className="text-[10px] font-mono text-indigo-300 font-semibold block mt-0.5">
                    support@flowmind.ai
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-950/40 border border-indigo-900/50 rounded-xl text-indigo-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Focal Hotline</h4>
                  <p className="text-[11px] text-slate-400 font-light leading-normal">
                    Hotline for enterprise teams encountering critical roadmap friction.
                  </p>
                  <span className="text-[10px] font-mono text-indigo-300 font-semibold block mt-0.5">
                    +1 (800) 555-FLOW (Ex. 4)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-950/40 border border-indigo-900/50 rounded-xl text-indigo-400 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Community Forum</h4>
                  <p className="text-[11px] text-slate-400 font-light leading-normal">
                    Connect with over 12,000 operators sharing deconstruction strategies.
                  </p>
                  <span className="text-[10px] font-mono text-indigo-300 font-semibold block mt-0.5 cursor-pointer hover:underline">
                    Join FlowMind Discord Community
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Lead Capture Newsletter Box */}
          <div className="bg-[#05040a] border border-indigo-950 rounded-3xl p-6 space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Neuroscience Digest
            </h3>
            <p className="text-[11px] text-slate-400 leading-normal font-light">
              Receive a bi-weekly summary of key attention-management literature, cognitive buffers, and framework guides.
            </p>

            {newsSuccess ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-[11px] font-mono font-bold flex items-center gap-1.5 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Successfully subscribed! Check inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="e.g. you@domain.com"
                  className="w-full bg-black/40 border border-indigo-950 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 placeholder-slate-600 font-light"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition flex items-center justify-center shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
