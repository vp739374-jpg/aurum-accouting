import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  HelpCircle, 
  ArrowRight, 
  Check, 
  TrendingDown, 
  Building, 
  Sparkles,
  Info
} from "lucide-react";
import { EstimatorInput } from "../types";

// Standard simulated legal tax models across popular states
const STATE_TAX_RATES: Record<string, { name: string; rate: number; selfEmploymentWaiver: boolean }> = {
  CA: { name: "California (8.0% avg corporate)", rate: 0.08, selfEmploymentWaiver: false },
  NY: { name: "New York (6.5% standard flat)", rate: 0.065, selfEmploymentWaiver: false },
  NJ: { name: "New Jersey (9.0% standard flat)", rate: 0.09, selfEmploymentWaiver: false },
  TX: { name: "Texas (No state individual income tax)", rate: 0.00, selfEmploymentWaiver: true },
  FL: { name: "Florida (No state individual income tax)", rate: 0.00, selfEmploymentWaiver: true },
  DE: { name: "Delaware (8.7% flat corporate rate)", rate: 0.087, selfEmploymentWaiver: false }
};

export default function TaxEstimator() {
  const [formData, setFormData] = useState<EstimatorInput>({
    grossRevenue: 150000,
    businessExpenses: 35000,
    state: "CA",
    entityType: "Single Member LLC"
  });

  const [reasonableSalaryPercent, setReasonableSalaryPercent] = useState<number>(40); // For S-Corp S-election simulation

  // Calculate taxes based on exact financial theory and selected entities
  const taxReport = useMemo(() => {
    const netIncome = Math.max(0, formData.grossRevenue - formData.businessExpenses);
    let federalTax = 0;
    let stateTax = 0;
    let selfEmploymentTax = 0;
    let sCorpSavings = 0;

    const chosenStateRate = STATE_TAX_RATES[formData.state]?.rate || 0.05;

    switch (formData.entityType) {
      case "C-Corporation":
        // Flat US Federal corporate tax is 21%
        federalTax = netIncome * 0.21;
        stateTax = netIncome * chosenStateRate;
        selfEmploymentTax = 0; // Corporate profits are not subject to SE tax
        break;

      case "S-Corporation":
        // In an S-Corp, owners pay themselves a 'reasonable W2 salary'.
        // Let's assume W2 is the specified percent (e.g. 40%) of Net Income.
        // Tax is progressive/pass-through on individual levels, but only W2 salary pays FICA payroll taxes (15.3% SE equivalent)
        const reasonableSalary = netIncome * (reasonableSalaryPercent / 100);
        const passThroughDistribution = netIncome - reasonableSalary;

        // Progressive Federal pass-through bracket simulation (approx 20% effective rate)
        federalTax = netIncome * 0.18;
        stateTax = netIncome * (chosenStateRate * 0.85);
        
        // Self-employment tax applies ONLY to the W2 salary portion (15.3% for FICA)
        selfEmploymentTax = reasonableSalary * 0.153;

        // S-Corp savings relative to typical Sole Prop / standard LLC
        const standardLLCSelfEmployment = netIncome * 0.9235 * 0.153;
        sCorpSavings = Math.max(0, standardLLCSelfEmployment - selfEmploymentTax);
        break;

      case "Sole Proprietorship":
      case "Single Member LLC":
      default:
        // Pass-through entities pay Self-Employment Tax (approx 15.3% of 92.35% of net profit up to bracket limit)
        selfEmploymentTax = netIncome * 0.9235 * 0.153;

        // Pass-through progressive federal rate simulation (approx 18.5% effective)
        federalTax = netIncome * 0.185;
        stateTax = netIncome * chosenStateRate;
        break;
    }

    const totalCalculatedTax = federalTax + stateTax + selfEmploymentTax;
    const remainingProfit = Math.max(0, netIncome - totalCalculatedTax);
    const effectiveTaxRate = netIncome > 0 ? (totalCalculatedTax / netIncome) * 100 : 0;

    return {
      netIncome,
      federalTax,
      stateTax,
      selfEmploymentTax,
      totalCalculatedTax,
      remainingProfit,
      effectiveTaxRate,
      sCorpSavings
    };
  }, [formData, reasonableSalaryPercent]);

  return (
    <section id="estimator" className="w-full bg-white border-t border-obsidian-ink/10 py-16 px-4 md:px-8 max-w-[1200px] mx-auto">
      
      {/* Editorial Title banner */}
      <div className="mb-12">
        <p className="text-xs font-mono uppercase text-iris-pulse tracking-wide mb-2 inline-flex items-center gap-1.5 font-medium">
          <Calculator className="w-3.5 h-3.5" /> Corporate Tax Planning Console
        </p>
        <h2 className="text-3xl md:text-4xl font-serif font-normal text-obsidian-ink tracking-tight">
          Compliant Business Tax Estimator
        </h2>
        <p className="text-sm md:text-base text-fog max-w-2xl mt-3 font-sans">
          Calculate estimated annual pass-through corporate liabilities dynamically. Slide parameters to contrast Sole Proprietorship benefits with tax-saving S-Corp elections.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Parameter Panel: Slide controllers (Level 1 Surface) */}
        <div className="lg:col-span-5 bg-neutral-50 p-6 rounded-lg border border-neutral-200 flex flex-col justify-between">
          <div className="space-y-6">
            
            <h4 className="text-xs font-bold uppercase tracking-wider text-obsidian-ink border-b border-ash/40 pb-2 mb-4">
              Enter annual projections
            </h4>

            {/* Estimated Annual Gross Revenue */}
            <div>
              <div className="flex justify-between items-center mb-2 font-sans font-medium text-xs text-obsidian-ink">
                <span>Annual Gross Revenue</span>
                <span className="font-mono text-xs font-semibold">
                  ${formData.grossRevenue.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="20000"
                max="1000000"
                step="5000"
                value={formData.grossRevenue}
                onChange={(e) => setFormData(prev => ({ ...prev, grossRevenue: parseInt(e.target.value) }))}
                className="w-full accent-obsidian-ink cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-fog font-mono mt-1">
                <span>$20k</span>
                <span>$500k</span>
                <span>$1M</span>
              </div>
            </div>

            {/* Estimated Annual Operating Expenses */}
            <div>
              <div className="flex justify-between items-center mb-2 font-sans text-xs text-obsidian-ink font-medium">
                <span>Operating Business Expenses</span>
                <span className="font-mono text-xs font-semibold">
                  ${formData.businessExpenses.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={Math.min(500000, formData.grossRevenue - 10000)}
                step="2500"
                value={formData.businessExpenses}
                onChange={(e) => setFormData(prev => ({ ...prev, businessExpenses: parseInt(e.target.value) }))}
                className="w-full accent-obsidian-ink cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-fog font-mono mt-1">
                <span>$0</span>
                <span>50% Max</span>
              </div>
            </div>

            {/* Entity structural Type option */}
            <div>
              <label className="block text-xs font-semibold text-obsidian-ink uppercase mb-2">
                Business Legal Structure
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["Sole Proprietorship", "Single Member LLC", "S-Corporation", "C-Corporation"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setFormData(prev => ({ ...prev, entityType: type }))}
                    className={`px-3 py-2.5 rounded text-xs text-left transition-all border font-medium ${
                      formData.entityType === type
                        ? "bg-obsidian-ink text-white border-obsidian-ink"
                        : "bg-white text-obsidian-ink hover:bg-neutral-100 border-neutral-200"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* State selection */}
            <div>
              <label className="block text-xs font-semibold text-obsidian-ink uppercase mb-2">
                Filing Jurisdiction State
              </label>
              <select
                value={formData.state}
                onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                className="w-full bg-white border border-neutral-300 rounded p-2.5 text-xs text-obsidian-ink focus:outline-none focus:ring-1 focus:ring-obsidian-ink"
              >
                {Object.entries(STATE_TAX_RATES).map(([code, config]) => (
                  <option key={code} value={code}>
                    {config.name}
                  </option>
                ))}
              </select>
            </div>

            {/* If S-Corp active, slide reasonable salary */}
            {formData.entityType === "S-Corporation" && (
              <div className="bg-iris-pulse/5 border border-iris-pulse/25 p-4 rounded-md">
                <div className="flex justify-between items-center mb-2 text-xs font-medium text-obsidian-ink">
                  <span className="flex items-center gap-1.5">
                    W-2 Reasonable Salary <Info className="w-3.5 h-3.5 text-iris-pulse" title="IRS mandate to avoid SE tax audit" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-iris-pulse">
                    {reasonableSalaryPercent}% of profit
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="70"
                  step="5"
                  value={reasonableSalaryPercent}
                  onChange={(e) => setReasonableSalaryPercent(parseInt(e.target.value))}
                  className="w-full accent-iris-pulse cursor-pointer"
                />
                <p className="text-[10px] text-fog mt-2 leading-relaxed">
                  IRS mandates paying pass-through owners a "Reasonable Salary". Taxing {reasonableSalaryPercent}% via payroll keeps distributions ({100 - reasonableSalaryPercent}%) exempt from self-employment taxes.
                </p>
              </div>
            )}

          </div>

          {/* CPA Note */}
          <div className="mt-8 pt-4 border-t border-dashed border-neutral-300 text-[11px] text-fog leading-relaxed">
            Note: FICA/FUTA thresholds and state corporate franchise taxes vary. This calculator provides pass-through estimates. Consultation validates localized strategies.
          </div>

        </div>

        {/* Right Output Panel: Clean modern graphics bar with detailed metrics */}
        <div className="lg:col-span-7 bg-white border border-neutral-250 p-6 rounded-lg flex flex-col justify-between">
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-obsidian-ink border-b border-ash/40 pb-2 mb-6 flex items-center justify-between">
              <span>Annualized Tax Liability Report</span>
              <span className="text-[10px] text-fog font-normal">State: {formData.state} - Tax Year 2026</span>
            </h4>

            {/* Income and Tax High Contrast Blocks */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-neutral-50 p-4 rounded-md">
                <span className="text-[10px] text-fog uppercase block font-mono">Net Operating Income</span>
                <span className="text-xl font-bold font-mono tracking-tight text-obsidian-ink">
                  ${taxReport.netIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="bg-red-50/40 border border-red-100 p-4 rounded-md">
                <span className="text-[10px] text-red-800 uppercase block font-mono">Total Est. Tax Burden</span>
                <span className="text-xl font-bold font-mono tracking-tight text-red-900">
                  ${taxReport.totalCalculatedTax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Elegant visual proportional progress bar breakdown */}
            <div className="mb-8">
              <span className="text-[10px] font-semibold text-obsidian-ink uppercase tracking-wide block mb-3">
                Profit Breakdown Chart
              </span>
              <div className="w-full h-7 rounded-sm overflow-hidden flex font-mono text-[9px] text-white font-medium">
                {/* Remaining Profit segment */}
                <div 
                  className="bg-emerald-600 hover:bg-emerald-700 transition-colors flex items-center justify-center"
                  style={{ width: `${Math.max(10, 100 - taxReport.effectiveTaxRate)}%` }}
                  title="Net Net Profit Remaining"
                >
                  {100 - taxReport.effectiveTaxRate > 15 && `Net Profit: ${Math.round(100 - taxReport.effectiveTaxRate)}%`}
                </div>
                {/* Federal Income Tax segment */}
                <div 
                  className="bg-obsidian-ink hover:opacity-90 transition-opacity flex items-center justify-center"
                  style={{ width: `${(taxReport.federalTax / Math.max(1, taxReport.netIncome)) * 100}%` }}
                  title="Federal Income Tax"
                >
                  {taxReport.federalTax > 0 && "FED"}
                </div>
                {/* State Tax segment */}
                <div 
                  className="bg-iris-pulse hover:opacity-90 transition-opacity flex items-center justify-center"
                  style={{ width: `${(taxReport.stateTax / Math.max(1, taxReport.netIncome)) * 100}%` }}
                  title="State Income Tax"
                >
                  {taxReport.stateTax > 0 && "ST"}
                </div>
                {/* Self Employment tax segment */}
                <div 
                  className="bg-amber-600 hover:opacity-90 transition-opacity flex items-center justify-center"
                  style={{ width: `${(taxReport.selfEmploymentTax / Math.max(1, taxReport.netIncome)) * 100}%` }}
                  title="Self-Employment Tax"
                >
                  {taxReport.selfEmploymentTax > 0 && "SE"}
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-[10px] font-sans text-fog mt-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-emerald-600 rounded-sm" /> Net Profit (${Math.round(taxReport.remainingProfit).toLocaleString()})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-obsidian-ink rounded-sm" /> Federal Income (${Math.round(taxReport.federalTax).toLocaleString()})
                </span>
                {taxReport.stateTax > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 bg-iris-pulse rounded-sm" /> State Income (${Math.round(taxReport.stateTax).toLocaleString()})
                  </span>
                )}
                {taxReport.selfEmploymentTax > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 bg-amber-600 rounded-sm" /> Self-Employment (${Math.round(taxReport.selfEmploymentTax).toLocaleString()})
                  </span>
                )}
              </div>
            </div>

            {/* Line items details table */}
            <div className="space-y-3 mb-6 bg-neutral-50/50 p-4 rounded border border-neutral-200">
              <div className="flex justify-between items-center text-xs font-sans text-obsidian-ink pb-2 border-b border-neutral-200">
                <span className="text-fog">Assessed Tax Class / Base Type:</span>
                <span className="font-semibold">{formData.entityType} ({formData.state})</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-fog font-sans">Federal Income Tax Levy:</span>
                <span className="font-semibold text-obsidian-ink">${taxReport.federalTax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-fog font-sans">State Franchise Tax Assessment:</span>
                <span className="font-semibold text-obsidian-ink">${taxReport.stateTax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono pb-2 border-b border-dashed border-neutral-200">
                <span className="text-fog font-sans">Self-Employment FICA FUTA:</span>
                <span className="font-semibold text-obsidian-ink">${taxReport.selfEmploymentTax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-sans text-obsidian-ink pt-1 font-semibold">
                <span>Effective Income Tax Rate:</span>
                <span className="font-mono text-iris-pulse">{taxReport.effectiveTaxRate.toFixed(1)}%</span>
              </div>
            </div>

          </div>

          {/* S-Corp Tax optimization dynamic advice */}
          {formData.entityType !== "S-Corporation" && taxReport.netIncome >= 75000 ? (
            <div className="bg-iris-pulse/5 border border-iris-pulse/30 rounded-lg p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-iris-pulse shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-bold text-obsidian-ink inline-flex items-center gap-1.5">
                    Recommended optimization candidate
                  </h5>
                  <p className="text-[11px] text-fog mt-1 leading-relaxed">
                    Based on your Net Profit of <strong>${Math.round(taxReport. netIncome).toLocaleString()}</strong>, filing an IRS Form 2553 S-Corporation Election can reduce self-employment tax liabilities, saving you an estimated <strong>${Math.round(taxReport.netIncome * 0.9235 * 0.153 - (taxReport.netIncome * 0.40 * 0.153)).toLocaleString()}</strong> annually.
                  </p>
                </div>
              </div>
            </div>
          ) : formData.entityType === "S-Corporation" && taxReport.sCorpSavings > 0 ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <TrendingDown className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-bold text-emerald-900">
                    S-Corp Election optimization unlocked
                  </h5>
                  <p className="text-[11px] text-emerald-800 mt-1 leading-relaxed">
                    You save approximately <strong>${Math.round(taxReport.sCorpSavings).toLocaleString('en-US')}</strong> in self-employment taxes compared to operating as a standard pass-through Single-Member LLC or Sole Proprietor.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Building className="w-5 h-5 text-obsidian-ink shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-bold text-obsidian-ink">Jurisdiction filing notes</h5>
                  <p className="text-[11px] text-fog mt-1 leading-relaxed">
                    Your state {STATE_TAX_RATES[formData.state]?.name} will tax net earnings at standard pass-through brackets. All filings undergo standard CPAs audits to prevent IRS auditing exposure.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}
