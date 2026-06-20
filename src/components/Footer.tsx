import React from "react";
import { Mail, Phone, Globe, Linkedin, Twitter, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenConsultation: () => void;
}

export default function Footer({ setActiveTab, onOpenConsultation }: FooterProps) {
  return (
    <footer className="w-full bg-white relative border-t border-obsidian-ink/10 overflow-hidden pt-16 pb-8">
      
      {/* Upper 60% halftone dotted pattern background mask */}
      <div className="absolute top-0 left-0 right-0 h-[60%] dotted-pattern opacity-[0.22] pointer-events-none z-0" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Core 4-Column Directory Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-neutral-200">
          
          {/* Left Block: Brand Slogan */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-obsidian-ink animate-pulse" />
              <span className="font-sans font-bold tracking-tight text-base text-obsidian-ink lowercase">
                aurum <span className="font-mono text-[10px] text-iris-pulse font-medium">/ CPA</span>
              </span>
            </div>
            <p className="text-xs text-fog leading-relaxed max-w-sm">
              Your trusted accounting partner for sustainable success. Providing premium, rigorous financial-advisory solutions across modern corporations.
            </p>
            <div className="pt-2">
              <motion.button
                onClick={onOpenConsultation}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-obsidian-ink text-white font-medium text-xs px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                Schedule expert review
              </motion.button>
            </div>
          </div>

          {/* Column 1: Services */}
          <div className="col-span-1 md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-obsidian-ink uppercase tracking-wider font-mono">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-fog">
              {[
                { label: "Bookkeeping & Accounting", value: "services" },
                { label: "Sales Tax Nexus Filing", value: "services" },
                { label: "Corporate Advisory Strategy", value: "services" },
                { label: "CPA Tax Preparation", value: "services" },
                { label: "Payroll Compliance Reports", value: "services" }
              ].map((serv, i) => (
                <motion.li key={i} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <button onClick={() => { setActiveTab(serv.value); }} className="hover:text-obsidian-ink text-left transition-colors cursor-pointer">
                    {serv.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Column 2: Company / Core */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-obsidian-ink uppercase tracking-wider font-mono">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-fog">
              {[
                { label: "About Us", tab: "home" },
                { label: "Why Choose Us", tab: "home" }
              ].map((item, i) => (
                <motion.li key={i} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <button onClick={() => { setActiveTab(item.tab); }} className="hover:text-obsidian-ink text-left transition-colors cursor-pointer">
                    {item.label}
                  </button>
                </motion.li>
              ))}
              <motion.li whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <span className="hover:text-obsidian-ink cursor-pointer transition-colors">
                  Careers & Partners
                </span>
              </motion.li>
            </ul>
          </div>

          {/* Column 3: Contacts */}
          <div className="col-span-2 md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-obsidian-ink uppercase tracking-wider font-mono">
              Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-fog font-sans">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-obsidian-ink shrink-0" />
                <a href="mailto:info@aurumaccounting.net" className="hover:text-obsidian-ink hover:underline">
                  info@aurumaccounting.net
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-obsidian-ink shrink-0" />
                <a href="tel:+18486672155" className="hover:text-obsidian-ink hover:underline">
                  +1 (848) 667-2155
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-obsidian-ink shrink-0" />
                <span className="font-mono">aurumaccounting.net</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Row: Copyright, slogan, and inline social triggers */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span className="text-[11px] text-fog font-sans">
              &copy; {new Date().getFullYear()} Aurum Accounting & Tax Advisory. All rights reserved.
            </span>
            <span className="hidden sm:inline-block text-ash">|</span>
            <span className="text-[11px] text-iris-pulse font-sans font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-iris-pulse" /> Fully Compliant With IRC Regulations
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <span className="text-xs italic text-fog font-serif hidden lg:inline">
              "Your trusted accounting partner for sustainable success"
            </span>
            <div className="flex items-center gap-3 text-obsidian-ink">
              <motion.a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                whileHover={{ scale: 1.15, rotate: 3 }}
                className="hover:text-iris-pulse transition-colors" 
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
              <motion.a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                whileHover={{ scale: 1.15, rotate: -3 }}
                className="hover:text-iris-pulse transition-colors" 
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </div>

      </div>

    </footer>
  );
}
