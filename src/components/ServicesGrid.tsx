import React, { useState } from "react";
import { 
  Plus,
  Minus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ServiceItem } from "../types";

const FIRM_SERVICES: ServiceItem[] = [
  {
    id: "bookkeeping",
    title: "Bookkeeping & Accounting Ledger",
    description: "Keep pristine real-time general ledgers, accounts payable, accounts receivable, and balance sheet documentation to simplify IRS reporting processes.",
    detailedPoints: [
      "Monthly reconciliations of business bank accounts and credit cards",
      "GAAP compliant balance sheets, cash flow, and profit & loss statements",
      "Seamless software synchronization with QuickBooks, Xero, and corporate bank channels",
      "Receipt extraction, indexing, and digital invoice archiving logs"
    ]
  },
  {
    id: "salestax",
    title: "Sales Tax Registration & Filing",
    description: "Navigate state nexus threshold guidelines, set up compliant sales tax collection profiles, and complete automated municipal filings.",
    detailedPoints: [
      "Multi-state sales tax nexus assessment and registration dockets",
      "Wayfair decision compliance reviews for modern E-commerce and retailers",
      "Local county, city, and state sales tax reporting calculations",
      "Automated e-filing directly with state tax commissioners"
    ]
  },
  {
    id: "consulting",
    title: "Financial Consulting & Tax Strategy",
    description: "Collaborative, highly strategic CFO advising focused on corporate restructuring, capital investments, and asset amortization mapping.",
    detailedPoints: [
      "Entity structure counseling (Sole Proprietorship vs LLC vs S-Corp vs C-Corp)",
      "Section 179 asset expensing planning for capital investment incentives",
      "Strategic tax shelter analysis, maximizing multi-state and international exemptions",
      "Risk modeling and internal audit simulations prior to IRS reviews"
    ]
  },
  {
    id: "taxfiling",
    title: "CPA Tax Filing & Preparation",
    description: "Complete individual, partnership, corporate, estate, and nonprofit tax returns, prepared with exhaustive focus and precision.",
    detailedPoints: [
      "Form 1120 / 1120-S Corporate Tax returns preparation and e-filing",
      "Form 1065 Partnership filings and Schedule K-1 distribution logs",
      "Form 990 Nonprofit annual info return dockets and estate compliance",
      "High net-worth personal tax layout (Form 1040 & Schedules A, C, E)"
    ]
  },
  {
    id: "payroll",
    title: "Payroll Services & Tax Compliance",
    description: "Process reliable contractor and staff payroll alongside automated quarterly IRS Form 941 reports, keeping your venture highly compliant.",
    detailedPoints: [
      "W-2 salary processing and automated pay stub dispatching",
      "Quarterly Federal payroll returns (Forms 941 and 940) management",
      "Form 1099-NEC and 1099-MISC non-employee compensation filis",
      "State unemployment tax calculations (SUTA/FUTA) configuration"
    ]
  }
];

export default function ServicesGrid() {
  const [expandedId, setExpandedId] = useState<string | null>("bookkeeping");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="w-full bg-white border-t border-obsidian-ink/10 py-16 px-4 md:px-8 max-w-[1200px] mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Sticky description and brand ethos with motion */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          className="lg:col-span-4 lg:sticky lg:top-24 space-y-6"
        >
          <p className="text-xs font-mono uppercase text-iris-pulse tracking-wide font-medium">
            Pragmatic Operational Services
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-normal text-obsidian-ink tracking-tight leading-tight">
            Accurate and Insightful Financial Management
          </h2>
          <p className="text-xs sm:text-sm text-fog leading-relaxed font-sans font-normal">
            Aurum Accounting is dedicated to empowering businesses with accurate and reliable financial solutions tailored to your unique logistics. Our services are divided into clear operational categories, guaranteeing absolute performance on accounting books and compliance with state and federal IRS mandates.
          </p>
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xs text-fog italic border-l-2 border-obsidian-ink pl-4 mt-4"
          >
            "Accuracy in the ledgers is the absolute bedrock of commercial freedom."
          </motion.div>
        </motion.div>

        {/* Right column: Accordion service roster with beautiful stagger triggers */}
        <div className="lg:col-span-8 divide-y divide-obsidian-ink/10 border-t border-b border-obsidian-ink/10">
          {FIRM_SERVICES.map((sec, index) => (
            <motion.div 
              key={sec.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="py-6 transition-all"
            >
              
              <button
                onClick={() => toggleExpand(sec.id)}
                className="w-full flex items-center justify-between text-left group focus:outline-none cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-iris-pulse font-semibold">
                    {sec.id === "bookkeeping" && "01/"}
                    {sec.id === "salestax" && "02/"}
                    {sec.id === "consulting" && "03/"}
                    {sec.id === "taxfiling" && "04/"}
                    {sec.id === "payroll" && "05/"}
                  </span>
                  <motion.h3 
                    layout="position"
                    className="text-lg md:text-xl font-serif text-obsidian-ink group-hover:text-amber-700 transition-colors"
                  >
                    {sec.title}
                  </motion.h3>
                </div>
                
                <motion.div 
                  animate={{ rotate: expandedId === sec.id ? 90 : 0 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="w-8 h-8 rounded-full border border-obsidian-ink/15 flex items-center justify-center text-obsidian-ink group-hover:bg-neutral-50 transition-colors"
                >
                  {expandedId === sec.id ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </motion.div>
              </button>

              {/* Explanatory dropdown with elegant heights and slides */}
              <AnimatePresence initial={false}>
                {expandedId === sec.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, y: -8 }}
                    animate={{ height: "auto", opacity: 1, y: 0 }}
                    exit={{ height: 0, opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pl-8 pr-4 space-y-4 pb-2">
                      <p className="text-xs sm:text-[13px] text-fog leading-relaxed font-sans max-w-xl">
                        {sec.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-2">
                        {sec.detailedPoints.map((pt, idx) => (
                          <motion.div 
                            key={idx} 
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 + 0.1 }}
                            className="flex items-start gap-2 text-xs text-obsidian-ink/90 font-sans"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-iris-pulse mt-1.5 shrink-0" />
                            <span>{pt}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
