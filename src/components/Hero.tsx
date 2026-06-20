import { ArrowRight, Sparkles, Check, ClipboardList } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onGetStarted: () => void;
  onSecondaryAction: () => void;
}

export default function Hero({ onGetStarted, onSecondaryAction }: HeroProps) {
  // Stagger container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  // Upward slide and fade-in for editorial elements
  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 90, damping: 15 },
    },
  };

  return (
    <section className="w-full bg-white py-12 md:py-20 lg:py-24 px-4 md:px-8 max-w-[1200px] mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left column: Editorial Brand Headline copy with motion stagger */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          
          {/* Subtle Tagline Badge */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            className="inline-flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200/80 px-3.5 py-1.5 rounded-full w-fit mb-6 transition-colors shadow-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-iris-pulse animate-pulse" />
            <span className="text-[12px] font-sans font-semibold uppercase tracking-wider text-obsidian-ink">
              Accurate & Insightful CPA Advisory
            </span>
          </motion.div>

          {/* Compressed Display Serif headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-[44px] sm:text-[56px] lg:text-[72px] font-serif font-normal text-obsidian-ink leading-[1.05] tracking-[-0.035em] mb-6"
          >
            Empowering Your Business with Financial Solutions
          </motion.h1>

          {/* Prestige Mission Description */}
          <motion.p 
            variants={itemVariants}
            className="text-[16px] sm:text-[18px] text-fog leading-relaxed tracking-[-0.02em] mb-10 max-w-xl font-sans font-normal"
          >
            Aurum Accounting is dedicated to empowering businesses with accurate and reliable financial solutions tailored to your needs. Every strategic recommendation is rooted in precision, bringing confidence to your growth and absolute compliance to your filing.
          </motion.p>

          {/* Dual CTAs — Pill Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <motion.button
              onClick={onGetStarted}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-obsidian-ink hover:bg-obsidian-ink/90 text-white text-[15px] font-medium px-7 py-4 rounded-full transition-shadow inline-flex items-center justify-center gap-2 group cursor-pointer shadow-md shadow-obsidian-ink/10"
            >
              Get Started <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
            <motion.button
              onClick={onSecondaryAction}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="border border-obsidian-ink hover:bg-obsidian-ink hover:text-white text-obsidian-ink text-[15px] font-medium px-7 py-4 rounded-full transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Talk to an Advisor
            </motion.button>
          </motion.div>

          {/* Trust indicators with tiny layout icons */}
          <motion.div 
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-dashed border-ash/50 flex flex-wrap items-center gap-y-3 gap-x-8"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-fog">
              <Check className="w-4 h-4 text-obsidian-ink shrink-0" /> IRS Tax Compliant Filing
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-fog">
              <Check className="w-4 h-4 text-obsidian-ink shrink-0" /> 100% CPA Verified Ledgers
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-fog">
              <Check className="w-4 h-4 text-obsidian-ink shrink-0" /> Real-time Gemini Tax Audit
            </div>
          </motion.div>
        </motion.div>

        {/* Right column: Editorial Abstract Wash with dynamic overlaps & Mockups */}
        <div className="lg:col-span-5 relative flex items-center justify-center py-6">
          
          {/* Abstract Green/Teal Painted Organic Wash background with gentle pulsing/rotating */}
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 0.98, 1],
              rotate: [-4, -2, -6, -4],
            }}
            transition={{ 
              duration: 12, 
              ease: "easeInOut", 
              repeat: Infinity,
            }}
            className="absolute inset-0 w-full h-[115%] bg-gradient-to-tr from-deep-teal/25 via-deep-teal/5 to-transparent rounded-[40px] rotate-[-4deg] opacity-95 blur-xl pointer-events-none" 
          />
          
          {/* Decorative artistic organic line representing elite advisory flow */}
          <div className="absolute -top-12 -right-8 w-64 h-64 border border-deep-teal/45 rounded-full opacity-10 pointer-events-none" />
          
          {/* Mockup deck */}
          <div className="relative w-full max-w-md aspect-[4/5] flex flex-col justify-between">
            
            {/* Dashboard Screenshot Overlay (Level 1 Surface) with constant subtle breathing float */}
            <motion.div 
              initial={{ y: 35, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="w-full bg-white border border-obsidian-ink/10 rounded-xl p-5 shadow-lg relative z-10 self-start cursor-pointer group"
            >
              {/* Dynamic light audit sweep line */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-iris-pulse/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              
              <div className="flex items-center justify-between border-b border-ash/40 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-iris-pulse/10 flex items-center justify-center text-iris-pulse">
                    <ClipboardList className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-obsidian-ink tracking-tight font-serif">Aurum Ledger Pro</p>
                    <p className="text-[10px] text-fog">Real-time Balance</p>
                  </div>
                </div>
                <div className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-medium">
                  Approved
                </div>
              </div>

              {/* Stats overview */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-neutral-50 px-3 py-2 rounded-lg">
                  <p className="text-[9px] text-fog uppercase tracking-wider">Estimated Q3 Taxes</p>
                  <p className="text-sm font-bold text-obsidian-ink tracking-tight font-mono">$12,480.00</p>
                </div>
                <div className="bg-neutral-50 px-3 py-2 rounded-lg">
                  <p className="text-[9px] text-fog uppercase tracking-wider">Identified Deductions</p>
                  <p className="text-sm font-bold text-iris-pulse tracking-tight font-mono">$34,810.00</p>
                </div>
              </div>

              {/* Mini ledger row item */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-neutral-100 font-mono">
                  <span className="text-fog">IRS Sec. 179 Dev Server</span>
                  <span className="font-medium text-emerald-600">-$3,150.00</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-neutral-100 font-mono">
                  <span className="text-fog">Compliant Client Luncheon</span>
                  <span className="font-medium text-emerald-600">-$248.50</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1.5 font-mono">
                  <span className="text-fog">Sales Tax Registration</span>
                  <span className="font-medium text-obsidian-ink">-$120.00</span>
                </div>
              </div>

              {/* Dynamic bottom feedback banner */}
              <div className="mt-4 pt-3.5 border-t border-neutral-100 flex items-center justify-between text-[11px]">
                <span className="text-fog inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-iris-pulse animate-spin" style={{ animationDuration: '3s' }} /> AI Auditor Insights Ready
                </span>
                <span className="text-iris-pulse hover:underline font-semibold cursor-pointer">Analyze Ledger →</span>
              </div>
            </motion.div>

            {/* Device Mobile App Mockup Frame overlapping behind with distinct slow floating */}
            <motion.div 
              initial={{ x: 50, y: -10, opacity: 0 }}
              animate={{ 
                x: 0, 
                y: [0, -10, 0],
              }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              transition={{ 
                x: { duration: 0.8, delay: 0.15 },
                y: { duration: 5, ease: "easeInOut", repeat: Infinity },
              }}
              style={{ rotate: '3.5deg' }}
              className="absolute -bottom-6 right-2 w-56 bg-white border-4 border-obsidian-ink rounded-[28px] overflow-hidden p-3 shadow-2xl z-20 transition-transform duration-300 cursor-pointer"
            >
              {/* Speaker capsule & camera notch slot */}
              <div className="w-16 h-3.5 bg-obsidian-ink mx-auto rounded-full mb-3 flex items-center justify-around px-2">
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <div className="w-6 h-1 rounded-full bg-white/20" />
              </div>

              {/* App UI Surface */}
              <div className="bg-neutral-50 px-2 py-3 rounded-[18px]">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-[10px] font-bold text-obsidian-ink">Advisory Chat</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                {/* Simulated consultant chat message bubbles */}
                <div className="space-y-2 mb-3">
                  <div className="bg-obsidian-ink text-white p-2 rounded-lg text-[9px] leading-snug">
                    "Arthur, does leasing my logistics vehicles save more than depreciating Section 179 outright?"
                  </div>
                  <div className="bg-white border border-neutral-200 text-obsidian-ink p-2 rounded-lg text-[9px] leading-snug">
                    "If annual business mileage exceeds 18,000, leasing nets higher operational deductions. Otherwise, Section 179 provides immediate offset..."
                  </div>
                </div>

                {/* Small indicator */}
                <div className="bg-iris-pulse/15 text-iris-pulse text-[8px] font-bold py-1 px-2 rounded-md text-center">
                  Arthur virtual consultant active
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
