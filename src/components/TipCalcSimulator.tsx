import React, { useState } from "react";
import { Calculator, Users, Percent, DollarSign } from "lucide-react";

export default function TipCalcSimulator() {
  const [bill, setBill] = useState<number>(75);
  const [tipPct, setTipPct] = useState<number>(15);
  const [people, setPeople] = useState<number>(3);

  const calculatedTipTotal = (bill * tipPct) / 100;
  const totalBill = bill + calculatedTipTotal;
  const tipPerPerson = people > 0 ? calculatedTipTotal / people : 0;
  const totalPerPerson = people > 0 ? totalBill / people : 0;

  return (
    <div className="w-full bg-slate-950/60 border border-white/5 p-4 rounded-xl flex flex-col gap-3">
      <div className="flex justify-between items-center pb-1 border-b border-white/5">
        <div className="flex items-center gap-1.5">
          <Calculator className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-medium text-slate-300">TIP & BILL DISTRIBUTOR</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 font-bold">LIVE MATRIX</span>
      </div>

      <div className="space-y-3">
        {/* Bill Input */}
        <div>
          <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-bold block mb-1">
            Bill Amount ($)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-slate-500 text-xs font-mono">$</span>
            <input
              type="number"
              value={bill === 0 ? "" : bill}
              onChange={(e) => setBill(Math.max(0, parseFloat(e.target.value) || 0))}
              id="tip-input-bill"
              className="w-full bg-slate-900 border border-white/5 focus:border-cyan-500/30 text-white font-mono text-xs pl-8 pr-3 py-2 rounded-lg outline-none"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Tip Percent Input Slider & Buttons */}
        <div>
          <div className="flex justify-between mb-1">
            <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-bold">
              Tip Percentage
            </label>
            <span className="text-xs text-cyan-400 font-mono font-bold">{tipPct}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={tipPct}
            onChange={(e) => setTipPct(parseInt(e.target.value, 10))}
            id="tip-input-slider"
            className="w-full accent-cyan-400 bg-slate-900 h-1 rounded-lg cursor-pointer"
          />
          <div className="grid grid-cols-4 gap-1.5 mt-1.5">
            {[10, 15, 18, 20].map((preset) => (
              <button
                key={preset}
                onClick={() => setTipPct(preset)}
                id={`tip-preset-btn-${preset}`}
                className={`py-1 text-[10px] font-mono rounded border cursor-pointer transition-all ${
                  tipPct === preset
                    ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/20 font-bold"
                    : "bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/10"
                }`}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>

        {/* Patrons Split Count */}
        <div>
          <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-semibold block mb-1">
            Number of Patrons (Splits)
          </label>
          <div className="relative">
            <Users className="absolute left-3 top-2.5 text-slate-550 w-3.5 h-3.5" />
            <input
              type="number"
              min="1"
              value={people}
              onChange={(e) => setPeople(Math.max(1, parseInt(e.target.value, 10) || 1))}
              id="tip-input-splits"
              className="w-full bg-slate-900 border border-white/5 focus:border-cyan-500/30 text-white font-mono text-xs pl-9 pr-3 py-2 rounded-lg outline-none"
              placeholder="1"
            />
          </div>
        </div>
      </div>

      {/* Computation Outputs Grid */}
      <div className="bg-slate-900/40 p-3 rounded-lg border border-white/5 grid grid-cols-2 gap-3 mt-1.5">
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-mono text-slate-400">Tip / Person</span>
          <div className="text-sm font-bold font-sans text-white">
            ${tipPerPerson.toFixed(2)}
          </div>
        </div>

        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-mono text-slate-400 font-bold text-cyan-400">Total / Person</span>
          <div className="text-sm font-bold font-sans text-cyan-400">
            ${totalPerPerson.toFixed(2)}
          </div>
        </div>

        <div className="space-y-0.5 border-t border-white/5 pt-1.5">
          <span className="text-[9px] uppercase font-mono text-slate-400">Total Tip</span>
          <div className="text-xs font-mono text-slate-300">
            ${calculatedTipTotal.toFixed(2)}
          </div>
        </div>

        <div className="space-y-0.5 border-t border-white/5 pt-1.5">
          <span className="text-[9px] uppercase font-mono text-slate-400">Gross Total</span>
          <div className="text-xs font-mono text-slate-300">
            ${totalBill.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}
