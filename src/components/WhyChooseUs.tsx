import React from "react";
import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const drawAction = {
    hidden: { strokeDashoffset: 120, opacity: 0 },
    visible: {
      strokeDashoffset: 0,
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 18,
        delay: custom * 0.12,
      },
    }),
  };

  return (
    <section className="w-full bg-carbon text-white py-20 px-4 md:px-8 mt-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Section Header */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16 text-left"
        >
          <p className="text-xs font-mono uppercase text-iris-pulse tracking-widest mb-3 font-semibold">
            The Aurum Difference
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-normal text-white tracking-tight leading-[1.12]">
            Why Choose Aurum Accounting
          </h2>
          <p className="text-sm md:text-base text-fog max-w-xl mt-4 font-sans leading-relaxed">
            Our commitment to excellence and attention to detail ensure that you receive the highest quality of service, empowering you to make informed decisions with confidence.
          </p>
        </motion.div>

        {/* 3-Up Dark Feature Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: Personalized Support */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            custom={0}
            whileHover={{ y: -6, borderColor: "rgba(255, 255, 255, 0.15)" }}
            className="bg-graphite rounded-lg p-8 flex flex-col justify-between aspect-[4/3] border border-white/5 transition-colors cursor-pointer"
          >
            
            {/* Architectural Isometric Linear Canvas Art Symbol */}
            <div className="w-full h-12 relative opacity-70 mb-4 overflow-hidden">
              <svg className="w-full h-full text-[#5e5e66]" viewBox="0 0 200 40" fill="none">
                <line x1="10" y1="35" x2="190" y2="35" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <motion.path 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  d="M40,35 L70,10 L100,35 L130,5 L160,35" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                />
                <motion.circle 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 0.3 }}
                  cx="70" cy="10" r="3.5" fill="#fbcfe8" 
                />
                <motion.circle 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2, duration: 0.3 }}
                  cx="130" cy="5" r="3.5" fill="#e9d5ff" 
                />
              </svg>
            </div>

            <div>
              <h3 className="text-lg md:text-xl font-sans font-medium text-white mb-3">
                Personalized Support
              </h3>
              <p className="text-xs md:text-sm text-fog leading-relaxed font-sans font-normal">
                Our team provides bespoke support tailored to meet the unique needs and operational logistics of each business and individual client.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Proven Expertise */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            custom={1}
            whileHover={{ y: -6, borderColor: "rgba(255, 255, 255, 0.15)" }}
            className="bg-graphite rounded-lg p-8 flex flex-col justify-between aspect-[4/3] border border-white/5 transition-colors cursor-pointer"
          >
            
            {/* Architectural Isometric Linear Canvas Art Symbol 2 */}
            <div className="w-full h-12 relative opacity-70 mb-4 overflow-hidden">
              <svg className="w-full h-full text-[#5e5e66]" viewBox="0 0 200 40" fill="none">
                <motion.path 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  d="M20,35 L40,5 L60,35 M60,35 L80,15 L100,35 M100,35 L120,5 L140,35 M140,35 L160,20 L180,35" 
                  stroke="currentColor" 
                  strokeWidth="1.2" 
                />
                <line x1="20" y1="35" x2="180" y2="35" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div>
              <h3 className="text-lg md:text-xl font-sans font-medium text-white mb-3">
                Proven Expertise
              </h3>
              <p className="text-xs md:text-sm text-fog leading-relaxed font-sans font-normal">
                Whether streamlining active corporate bookkeeping or maximizing critical write-offs, our experienced tax attorneys and CPAs deliver precision.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Accuracy & Excellence */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            custom={2}
            whileHover={{ y: -6, borderColor: "rgba(255, 255, 255, 0.15)" }}
            className="bg-graphite rounded-lg p-8 flex flex-col justify-between aspect-[4/3] border border-white/5 transition-colors cursor-pointer"
          >
            
            {/* Architectural Isometric Linear Canvas Art Symbol 3 */}
            <div className="w-full h-12 relative opacity-70 mb-4 overflow-hidden">
              <svg className="w-full h-full text-[#5e5e66]" viewBox="0 0 200 40" fill="none">
                <motion.circle 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                  cx="100" cy="20" r="15" 
                  stroke="currentColor" 
                  strokeWidth="1.2" 
                />
                <motion.circle 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  cx="100" cy="20" r="8" 
                  stroke="currentColor" 
                  strokeWidth="1.2" 
                  strokeDasharray="2 2" 
                />
                <line x1="100" y1="5" x2="100" y2="35" stroke="currentColor" strokeWidth="1" />
                <line x1="85" y1="20" x2="115" y2="20" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div>
              <h3 className="text-lg md:text-xl font-sans font-medium text-white mb-3">
                Accuracy & Excellence
              </h3>
              <p className="text-xs md:text-sm text-fog leading-relaxed font-sans font-normal">
                Aurum enforces exact checks. Our 1px hairline audit standards protect you from IRS tax query exposure completely.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Closing Narrative and consultation invitation info banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="bg-graphite border border-white/5 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="max-w-xl">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-iris-pulse mb-1 font-mono">
              The Path to Prosperous Future
            </h4>
            <p className="text-xs md:text-sm text-fog leading-relaxed font-sans">
              Reach out to us today to learn how we can assist you in achieving your corporate financial goals, protecting your personal estate, and preparing for sustainable success.
            </p>
          </div>
          <motion.a
            href="mailto:info@aurumaccounting.net"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white hover:bg-neutral-100 text-obsidian-ink text-xs font-semibold px-6 py-3 rounded-full flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            Email us today <ChevronRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
