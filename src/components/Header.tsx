import React from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenConsultation: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: "home", label: "Overview" },
    { id: "services", label: "Services" },
    { id: "estimator", label: "Tax Estimator" },
  ];

  return (
    <header className="w-full z-50 sticky top-0 bg-white">
      {/* 2. Main Navigation Bar */}
      <div className="w-full h-16 px-4 md:px-8 border-b border-obsidian-ink/10 flex items-center justify-between">
        {/* Left Side: Editorial Wordmark logo */}
        <div 
          onClick={() => setActiveTab("home")} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-obsidian-ink transition-transform group-hover:scale-125" />
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5">
            <span className="font-sans font-bold tracking-tight text-lg text-obsidian-ink lowercase">
              aurum
            </span>
            <span className="hidden sm:inline-block text-[11px] font-sans text-fog tracking-wide">
              / Accounting & Tax Advisory
            </span>
          </div>
        </div>

        {/* Center: Main Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-[14px] font-sans transition-all relative py-1 hover:text-obsidian-ink ${
                activeTab === item.id 
                  ? "text-obsidian-ink font-medium" 
                  : "text-fog"
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-obsidian-ink" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Area: Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenConsultation}
            className="bg-obsidian-ink hover:opacity-90 text-[13px] tracking-tight text-white font-medium px-4 py-2 rounded-full transition-all inline-flex items-center gap-1.5 cursor-pointer"
          >
            Schedule advisory
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenConsultation}
            className="sm:hidden bg-obsidian-ink text-white text-[11px] font-medium px-3 py-1.5 rounded-full"
          >
            Consult
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-obsidian-ink hover:bg-neutral-100 rounded-lg transition-all"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-white border-b border-obsidian-ink/10 py-4 px-4 flex flex-col gap-3 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left py-2 px-3 text-sm rounded ${
                activeTab === item.id 
                  ? "bg-neutral-100 text-obsidian-ink font-semibold" 
                  : "text-fog hover:bg-neutral-50"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="h-px bg-neutral-100 my-1" />
          <div className="flex items-center justify-end px-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="bg-obsidian-ink text-white text-xs px-4 py-2 rounded-full font-medium"
            >
              Talk to Advisor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
