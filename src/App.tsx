import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import ServicesGrid from "./components/ServicesGrid";
import TaxEstimator from "./components/TaxEstimator";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";
import { Check, X, Loader2, Sparkles, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

export default function App() {
  useSmoothScroll();
  const [activeTab, setActiveTab] = useState<string>("home");
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("2026-06-25");
  const [bookingTime, setBookingTime] = useState("10:00");

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail) return;

    setIsSending(true);
    setSendError(null);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: bookingName,
          from_name: bookingName,
          from_email: bookingEmail,
          phone: "",
          service: "CPA Strategy Consultation",
          time: `${bookingDate} at ${bookingTime} UTC`,
          submitted_at: new Date().toLocaleString(),
        },
        EMAILJS_PUBLIC_KEY
      );

      setIsBooked(true);
      setTimeout(() => {
        setIsBooked(false);
        setBookingName("");
        setBookingEmail("");
        setSendError(null);
        setConsultModalOpen(false);
      }, 3200);
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError("Failed to send your request. Please try again or email us directly.");
    } finally {
      setIsSending(false);
    }
  };

  const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
    exit: { opacity: 0, y: -12, transition: { duration: 0.25, ease: "easeIn" } }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans select-text text-obsidian-ink relative">
      
      {/* Dynamic Navigation Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenConsultation={() => setConsultModalOpen(true)} 
      />

      {/* Main Dynamic Workspace Area */}
      <main className="flex-1 relative overflow-hidden">
        
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div 
              key="home"
              variants={pageTransition}
              initial="initial"
              animate="animate"
              exit="exit"
              className="divide-y divide-obsidian-ink/10"
            >
              
              {/* Split Screen Hero with mockups and visual art wash */}
              <Hero 
                onGetStarted={() => setActiveTab("estimator")} 
                onSecondaryAction={() => setConsultModalOpen(true)} 
              />

              {/* Horizontal Trust Partner Symmetrical Logo Strip (High-Contrast, Editorial) */}
              <div className="w-full bg-white py-12 border-t border-b border-obsidian-ink/10">
                <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                  <p className="text-[10px] font-mono tracking-widest uppercase text-center text-fog mb-8">
                    Vetted Financial Strategy Supporting Sovereign Growth
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-65">
                    <motion.div whileHover={{ scale: 1.05 }} className="font-sans font-bold tracking-tighter text-base text-obsidian-ink select-none cursor-pointer">
                      ● STRIPE FINANCIAL
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} className="font-sans font-bold tracking-tighter text-base text-obsidian-ink select-none cursor-pointer">
                      ▲ MERCURY BANKING
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} className="font-sans font-bold tracking-tighter text-base text-obsidian-ink select-none cursor-pointer">
                      ◆ VERCEL COMPLIANT
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} className="font-sans font-bold tracking-tighter text-base text-obsidian-ink select-none cursor-pointer">
                      ■ LINEAR SYSTEM
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} className="font-sans font-bold tracking-tighter text-base text-obsidian-ink select-none cursor-pointer">
                      ▼ BENCH BOOKS
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Services catalog with micro collapsible lists */}
              <ServicesGrid />

              {/* Interactive Tax Liability Calculator Panel */}
              <TaxEstimator />

              {/* Dark Why Choose Us Bento Section */}
              <WhyChooseUs />

              {/* Prestigious Editorial Case Testimonials */}
              <section className="w-full bg-white py-16 px-4 md:px-8 max-w-[1200px] mx-auto">
                <div className="text-center max-w-xl mx-auto mb-12">
                  <p className="text-xs font-mono uppercase text-iris-pulse tracking-wide font-medium">
                    Client Case Records
                  </p>
                  <h3 className="text-2xl md:text-3xl font-serif text-obsidian-ink tracking-tight mt-1">
                    Trusted by Strategic Founders
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Testimonial 1 */}
                  <motion.div 
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="border border-neutral-250 p-6 rounded-lg bg-neutral-50/50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1 mb-4 text-iris-pulse">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-iris-pulse text-iris-pulse" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-obsidian-ink/90 leading-relaxed italic font-serif">
                        "Transitioning our advertising agency bookkeeping to Aurum was the cleanest operational decision we made. Arthur advised us to file an S-Corp election on our LLC when we surpassed $120,000 profit, which saved us $8,500 in payroll SUTA taxes this quarter alone. Absolute rigor."
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-neutral-200/50 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-obsidian-ink uppercase tracking-wide">Marcus Vance</h4>
                        <p className="text-[10px] text-fog font-sans font-medium">Founder, Atlas Media Group</p>
                      </div>
                      <span className="text-[10px] font-mono text-iris-pulse select-none px-2.5 py-0.5 bg-iris-pulse/10 rounded font-medium">
                        TAX SAVING: $8.5k/Qtr
                      </span>
                    </div>
                  </motion.div>

                  {/* Testimonial 2 */}
                  <motion.div 
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="border border-neutral-250 p-6 rounded-lg bg-neutral-50/50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1 mb-4 text-iris-pulse">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-iris-pulse text-iris-pulse" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-obsidian-ink/90 leading-relaxed italic font-serif">
                        "I host complex, multi-state digital sales on Shopify and usually dread state tax nexus threshold audits. Aurum compiled our cross-state thresholds and e-filed everything automatically. The online client portal is flat, clean, and runs instantly."
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-neutral-200/50 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-obsidian-ink uppercase tracking-wide">Evelyn Thorne</h4>
                        <p className="text-[10px] text-fog font-sans font-medium">CFO, Solis Logistics LLC</p>
                      </div>
                      <span className="text-[10px] font-mono text-iris-pulse select-none px-2.5 py-0.5 bg-iris-pulse/10 rounded font-medium">
                        COMPLIANCE: 100% AUDIT PROOF
                      </span>
                    </div>
                  </motion.div>

                </div>
              </section>

            </motion.div>
          )}

          {/* 2. Interactive Tax Estimator Tab */}
          {activeTab === "estimator" && (
            <motion.div 
              key="estimator"
              variants={pageTransition}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <TaxEstimator />
            </motion.div>
          )}

          {/* 3. Services Roster Tab */}
          {activeTab === "services" && (
            <motion.div 
              key="services"
              variants={pageTransition}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ServicesGrid />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Footer block common to all screens */}
      <Footer 
        setActiveTab={setActiveTab} 
        onOpenConsultation={() => setConsultModalOpen(true)} 
      />

      {/* IMMERSIVE STRATEGY CALL DIALOG MODAL (100px pill buttons, flat card, hairline border) */}
      <AnimatePresence>
        {consultModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-obsidian-ink/65 backdrop-blur-xs flex items-center justify-center p-4 z-[9999]"
          >
            <motion.div 
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="bg-white border border-obsidian-ink/20 rounded-lg p-6 sm:p-8 max-w-md w-full relative shadow-2xl"
            >
              
              {/* Close button */}
              <button
                onClick={() => setConsultModalOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-neutral-100 text-obsidian-ink transition-colors cursor-pointer"
                aria-label="Close scheduler"
              >
                <X className="w-5 h-5" />
              </button>

              {isBooked ? (
                <div className="text-center py-8">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4 text-emerald-600"
                  >
                    <Check className="w-6 h-6" />
                  </motion.div>
                  <h4 className="text-lg font-serif font-semibold text-obsidian-ink tracking-tight">Strategy consultation Requested</h4>
                  <p className="text-xs text-fog max-w-xs mx-auto mt-2 leading-relaxed font-sans">
                    Excellent. We have recorded your reservation for <strong>{bookingDate}</strong> at <strong>{bookingTime} UTC</strong>. Marcus or Arthur will send formal board credentials to <strong>{bookingEmail}</strong> within 30 minutes.
                  </p>
                  <div className="mt-6 flex justify-center text-[10px] text-iris-pulse font-mono flex items-center gap-1.5 justify-center py-1 bg-iris-pulse/5 rounded">
                    <Sparkles className="w-3.5 h-3.5" /> CPA Secure Sync active
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  
                  <div>
                    <span className="text-[10px] font-semibold text-iris-pulse uppercase tracking-wider font-mono">
                      Aurum Priority Desk
                    </span>
                    <h3 className="text-xl font-serif text-obsidian-ink tracking-tight mt-1">
                      Schedule CPA Strategy Call
                    </h3>
                    <p className="text-xs text-fog mt-1 leading-relaxed font-sans">
                      Set up a complimentary 15-minute tax structures optimization slot with senior partners.
                    </p>
                  </div>

                  <div className="space-y-3 pt-3">
                    {/* Name field */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-obsidian-ink mb-1 font-mono">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="e.g. Rachel Thorne"
                        className="w-full bg-neutral-50 px-3 py-2.5 rounded border border-neutral-300 text-xs text-obsidian-ink focus:outline-none focus:ring-1 focus:ring-obsidian-ink font-sans"
                      />
                    </div>

                    {/* Email field */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-obsidian-ink mb-1 font-mono">
                        Business Email
                      </label>
                      <input
                        type="email"
                        required
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="e.g. rachel@solislogistics.com"
                        className="w-full bg-neutral-50 px-3 py-2.5 rounded border border-neutral-300 text-xs text-obsidian-ink focus:outline-none focus:ring-1 focus:ring-obsidian-ink font-sans"
                      />
                    </div>

                    {/* Grid date and time */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-obsidian-ink mb-1 font-mono">
                          Select Date
                        </label>
                        <input
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-neutral-50 px-3 py-2 rounded border border-neutral-300 text-xs text-obsidian-ink font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-obsidian-ink mb-1 font-mono">
                          Select UTC Slot
                        </label>
                        <input
                          type="time"
                          required
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full bg-neutral-50 px-3 py-2 rounded border border-neutral-300 text-xs text-obsidian-ink font-mono focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between gap-4">
                    <span className="text-[10px] text-fog leading-relaxed font-sans">
                      By submitting, you agree to secure accounting contact dockets.
                    </span>
                    <motion.button
                      type="submit"
                      disabled={isSending}
                      whileHover={isSending ? {} : { scale: 1.03 }}
                      whileTap={isSending ? {} : { scale: 0.97 }}
                      className="bg-obsidian-ink hover:opacity-90 disabled:opacity-60 text-white font-medium text-xs px-6 py-3 rounded-full shrink-0 transition-colors cursor-pointer inline-flex items-center gap-2"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        "Confirm Appointment"
                      )}
                    </motion.button>
                  </div>

                  {sendError && (
                    <p className="text-[11px] text-red-500 text-right mt-1 font-sans">{sendError}</p>
                  )}

                </form>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
