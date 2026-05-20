/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Mail, User, BookOpen, Send, CheckCircle2, MessageSquare, Terminal, Eye } from "lucide-react";
import { ContactMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [sessionMessages, setSessionMessages] = useState<ContactMessage[]>([]);
  const [showLogs, setShowLogs] = useState(false);

  // Load session logs on startup (if any exist)
  useEffect(() => {
    const saved = localStorage.getItem("asadullah_sent_messages");
    if (saved) {
      try {
        setSessionMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse existing message logs.");
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate real network delay for that smooth tactile feel
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: Math.random().toString(36).substring(2, 9),
        name: formData.name,
        email: formData.email,
        subject: formData.subject || "No Subject Specified",
        message: formData.message,
        timestamp: new Date().toISOString(),
      };

      const updated = [newMessage, ...sessionMessages];
      setSessionMessages(updated);
      localStorage.setItem("asadullah_sent_messages", JSON.stringify(updated));

      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Dismiss success glow after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1200);
  };

  const clearSessionLogs = () => {
    localStorage.removeItem("asadullah_sent_messages");
    setSessionMessages([]);
  };

  return (
    <section id="contact-section" className="w-full rounded-[2.5rem] p-8 bg-[#151518] border border-slate-800/50 shadow-xl scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-5 border-b border-slate-800/60">
        <div>
          <h3 className="font-display font-medium text-sm text-white flex items-center gap-2.5 uppercase tracking-widest">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            Tactile Message Center
          </h3>
          <p className="text-[10px] text-slate-500 mt-1 leading-normal">
            Transmit telemetry packets and personal messages directly to Asadullah's receiver.
          </p>
        </div>

        {/* Counter indicator and logs toggle */}
        {sessionMessages.length > 0 && (
          <button
            id="btn-toggle-logs"
            onClick={() => setShowLogs(!showLogs)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono flex items-center gap-2.5 border transition-all cursor-pointer ${
              showLogs 
                ? "bg-[#0a0a0c] text-indigo-400 border-indigo-500/30 ring-1 ring-indigo-500/10 font-medium" 
                : "bg-[#1c1c20]/60 text-slate-400 border-slate-800/50 hover:text-white"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            Sent Packages ({sessionMessages.length})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form panel */}
        <div className={`col-span-1 ${sessionMessages.length > 0 && showLogs ? "lg:col-span-7" : "lg:col-span-12"} transition-all duration-300`}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Field: Name */}
              <div className="relative">
                <label htmlFor="contact-name" className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">
                  Dispatcher Name
                </label>
                <div className="relative flex items-center">
                  <User className="absolute left-3.5 w-4 h-4 text-slate-500" />
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Asadullah / Guest"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#0a0a0c] border border-slate-850 text-sm text-white focus:outline-none focus:border-indigo-500/60 placeholder-slate-700 transition-all font-mono"
                  />
                </div>
              </div>

              {/* Field: Email */}
              <div className="relative">
                <label htmlFor="contact-email" className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">
                  Sender Email Node
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-slate-500" />
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="dispatch@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#0a0a0c] border border-slate-850 text-sm text-white focus:outline-none focus:border-indigo-500/60 placeholder-slate-700 transition-all font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Field: Subject */}
            <div className="relative">
              <label htmlFor="contact-subject" className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">
                Subject Frequency
              </label>
              <div className="relative flex items-center">
                <BookOpen className="absolute left-3.5 w-4 h-4 text-slate-500" />
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="e.g., Venture proposal, consultation request..."
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#0a0a0c] border border-slate-850 text-sm text-white focus:outline-none focus:border-indigo-500/60 placeholder-slate-700 transition-all font-mono"
                />
              </div>
            </div>

            {/* Field: Message */}
            <div className="relative">
              <label htmlFor="contact-message" className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">
                Packet Message Payload
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                placeholder="Compose your message nodes here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0c] border border-slate-850 text-sm text-white focus:outline-none focus:border-indigo-500/60 placeholder-slate-700 transition-all font-mono resize-none leading-relaxed"
              />
            </div>

            {/* Submit Control Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
              <div className="text-[10px] font-mono text-slate-500 text-center sm:text-left leading-normal">
                Transmissions are stored securely inside your local cache memory.
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <AnimatePresence>
                  {showSuccess && (
                    <motion.div
                      id="submit-success-indicator"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="px-3.5 py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-400 font-mono flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Packet Broadcast Successful!
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  id="btn-contact-submit"
                  type="submit"
                  disabled={isSubmitting || showSuccess}
                  className={`w-full sm:px-6 sm:py-3 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider font-mono flex items-center justify-center gap-2 cursor-pointer transition-all border ${
                    showSuccess
                      ? "bg-emerald-500 border-emerald-405 hover:bg-emerald-600 text-white shadow-emerald-500/10 shadow-lg"
                      : "bg-indigo-650 hover:bg-indigo-600 text-white border-indigo-500/30 hover:border-indigo-400 hover:shadow-indigo-500/20 active:scale-[0.98]"
                  } disabled:opacity-85`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"
                        layout
                      />
                      Broadcasting...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Transmit Packet
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Dynamic local transmission log feed panel */}
        <AnimatePresence>
          {sessionMessages.length > 0 && showLogs && (
            <motion.div
              id="transmission-logs-panel"
              initial={{ opacity: 0, scale: 0.95, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: "100%" }}
              exit={{ opacity: 0, scale: 0.95, width: 0 }}
              className="col-span-1 lg:col-span-5 flex flex-col justify-between max-h-[420px] rounded-[2rem] p-5 bg-[#0a0a0c] border border-slate-800/60 shadow-inner"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                <span className="text-[10px] font-mono uppercase font-bold text-indigo-400 flex items-center gap-1.5 animate-pulse">
                  <Terminal className="w-3.5 h-3.5" />
                  Terminal: Broadcast History
                </span>
                
                <button
                  id="btn-clear-logs"
                  onClick={clearSessionLogs}
                  className="text-[8px] font-mono px-2 py-0.5 rounded text-rose-500 hover:text-white border border-rose-505/20 hover:bg-rose-500/10 cursor-pointer transition-colors"
                >
                  Wipe Terminal
                </button>
              </div>

              {/* Message scroll container */}
              <div className="flex-1 overflow-y-auto space-y-3.5 pr-1.5 scrollbar-thin">
                {sessionMessages.map((msg) => (
                  <div key={msg.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-800/40 font-mono text-[10px] space-y-1">
                    <div className="flex justify-between text-slate-500 text-[8px] border-b border-slate-900 pb-1">
                      <span>Ref: #{msg.id}</span>
                      <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div className="text-slate-350 mt-1">
                      <strong className="text-indigo-400">{msg.name}</strong> 
                      <span className="opacity-60 text-slate-500"> ({msg.email})</span>
                    </div>
                    <div className="text-slate-400 text-[9px]">
                      Subj: <span className="text-white font-medium">{msg.subject}</span>
                    </div>
                    <p className="text-slate-500 italic mt-1.5 bg-black/40 p-2 rounded.5 leading-relaxed select-text">
                      "{msg.message}"
                    </p>
                  </div>
                ))}
              </div>

              <div className="text-[8px] text-slate-650 text-center font-mono mt-3 uppercase tracking-wider select-none">
                Telemetry nodes verified • Staged in local cache
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
