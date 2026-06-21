import React, { useState } from "react";
import { CheckCircle, AlertTriangle, Play, RefreshCw, Layers } from "lucide-react";

interface LedgerItem {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: "Cr" | "Dr";
  status: "matched" | "unmatched" | "unreconciled";
}

export default function BankReconSimulator() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stage, setStage] = useState<"idle" | "done">("idle");

  const [ledger, setLedger] = useState<LedgerItem[]>([
    { id: "L001", date: "2026-06-18", description: "FC Sales Deposit A", amount: 1540.0, type: "Cr", status: "unreconciled" },
    { id: "L002", date: "2026-06-19", description: "Vendor Payment: TechHub", amount: -450.00, type: "Dr", status: "unreconciled" },
    { id: "L003", date: "2026-06-19", description: "Merchant Fee Terminal B", amount: -24.50, type: "Dr", status: "unreconciled" },
    { id: "L004", date: "2026-06-20", description: "FC Capital Growth Div", amount: 3500.00, type: "Cr", status: "unreconciled" },
  ]);

  const [bankFeed, setBankFeed] = useState<LedgerItem[]>([
    { id: "B993", date: "2026-06-18", description: "ACH DEP FC SALES DEPOSIT", amount: 1540.0, type: "Cr", status: "unreconciled" },
    { id: "B994", date: "2026-06-19", description: "SYS-DEBIT WRONG-VAL TECHHUB", amount: -490.00, type: "Dr", status: "unreconciled" }, // Discrepancy ($40 diff)
    { id: "B995", date: "2026-06-19", description: "MERCH FEE TERM B OUT", amount: -24.50, type: "Dr", status: "unreconciled" },
    { id: "B997", date: "2026-06-20", description: "INTERNAL WIRE ACC PROD", amount: 3500.00, type: "Cr", status: "unreconciled" },
  ]);

  const triggerReconciliation = async () => {
    setIsProcessing(true);
    setLogs([]);
    setStage("idle");

    const steps = [
      "⚡ Initializing Transaction Reconciliation Engine...",
      "📂 Loading Internal Ledger Source: 4 transaction entries found.",
      "📂 Injecting Bank Statement Stream Source: 4 records detected.",
      "🧠 Indexing records with Date-Amount hashing algorithm...",
      "🔍 Crosschecking ledger entry L001 against Bank Statement ID B993...",
      "✅ PERFECT MATCH: 2026-06-18 ($1,540.00) synced securely.",
      "🔍 Crosschecking ledger entry L003 against Bank Statement ID B995...",
      "✅ PERFECT MATCH: 2026-06-19 ($24.50 Debit) verified.",
      "🔍 Crosschecking ledger entry L004 against Bank Statement ID B997...",
      "✅ PERFECT MATCH: 2026-06-20 ($3,500.00 Credit) reconciled.",
      "🔍 Crosschecking Vendor Payment TechHub (L002, $450.00)...",
      "❌ DISCREPANCY DETECTED: Bank statement record (B994) reports $490.00 ($40.00 unexpected variance)!",
      "⚠️ Flagging ID L002 for priority manual treasury review.",
      "🏁 Automated Audit Finished: 75% transactions reconciled instantly. 1 manual override flagged."
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setLogs((prev) => [...prev, steps[i]]);
    }

    // Mutate state of UI elements to show matched
    setLedger([
      { id: "L001", date: "2026-06-18", description: "FC Sales Deposit A", amount: 1540.0, type: "Cr", status: "matched" },
      { id: "L002", date: "2026-06-19", description: "Vendor Payment: TechHub", amount: -450.00, type: "Dr", status: "unmatched" },
      { id: "L003", date: "2026-06-19", description: "Merchant Fee Terminal B", amount: -24.50, type: "Dr", status: "matched" },
      { id: "L004", date: "2026-06-20", description: "FC Capital Growth Div", amount: 3500.00, type: "Cr", status: "matched" },
    ]);

    setBankFeed([
      { id: "B993", date: "2026-06-18", description: "ACH DEP FC SALES DEPOSIT", amount: 1540.0, type: "Cr", status: "matched" },
      { id: "B994", date: "2026-06-19", description: "SYS-DEBIT WRONG-VAL TECHHUB", amount: -490.00, type: "Dr", status: "unmatched" },
      { id: "B995", date: "2026-06-19", description: "MERCH FEE TERM B OUT", amount: -24.50, type: "Dr", status: "matched" },
      { id: "B997", date: "2026-06-20", description: "INTERNAL WIRE ACC PROD", amount: 3500.00, type: "Cr", status: "matched" },
    ]);

    setIsProcessing(false);
    setStage("done");
  };

  const resetSimulator = () => {
    setLedger([
      { id: "L001", date: "2026-06-18", description: "FC Sales Deposit A", amount: 1540.0, type: "Cr", status: "unreconciled" },
      { id: "L002", date: "2026-06-19", description: "Vendor Payment: TechHub", amount: -450.00, type: "Dr", status: "unreconciled" },
      { id: "L003", date: "2026-06-19", description: "Merchant Fee Terminal B", amount: -24.50, type: "Dr", status: "unreconciled" },
      { id: "L004", date: "2026-06-20", description: "FC Capital Growth Div", amount: 3500.00, type: "Cr", status: "unreconciled" },
    ]);
    setBankFeed([
      { id: "B993", date: "2026-06-18", description: "ACH DEP FC SALES DEPOSIT", amount: 1540.0, type: "Cr", status: "unreconciled" },
      { id: "B994", date: "2026-06-19", description: "SYS-DEBIT WRONG-VAL TECHHUB", amount: -490.00, type: "Dr", status: "unreconciled" },
      { id: "B995", date: "2026-06-19", description: "MERCH FEE TERM B OUT", amount: -24.50, type: "Dr", status: "unreconciled" },
      { id: "B997", date: "2026-06-20", description: "INTERNAL WIRE ACC PROD", amount: 3500.00, type: "Cr", status: "unreconciled" },
    ]);
    setLogs([]);
    setStage("idle");
  };

  return (
    <div className="w-full bg-slate-950/60 border border-white/5 p-4 rounded-2xl flex flex-col gap-4">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-medium text-slate-300">SYSTEM RECON ENGINE</span>
        </div>
        <div className="flex gap-2">
          {stage === "done" && (
            <button
              onClick={resetSimulator}
              id="recon-reset-btn"
              className="px-2.5 py-1 text-[11px] font-mono border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-lg text-slate-400 font-semibold transition cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3 h-3" /> RESET
            </button>
          )}
          <button
            onClick={triggerReconciliation}
            disabled={isProcessing}
            id="recon-trigger-execute-btn"
            className="px-3 py-1 bg-cyan-400 hover:bg-cyan-300 disabled:bg-slate-850 disabled:text-slate-500 text-slate-950 rounded-lg text-[11px] font-bold font-sans tracking-wide shadow transition cursor-pointer flex items-center gap-1.5"
          >
            {isProcessing ? "PROCESSING..." : <><Play className="w-3 h-3 fill-current" /> RUN AUTO MATCH</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Ledger */}
        <div className="bg-slate-900/40 border border-white/5 rounded-xl p-3">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 border-b border-white/5 pb-1">
            FC Internal Ledger Book
          </div>
          <div className="space-y-1.5 overflow-hidden">
            {ledger.map((item) => (
              <div
                key={item.id}
                className={`p-2 rounded text-[11px] flex justify-between items-center ${
                  item.status === "matched"
                    ? "bg-emerald-500/5 border border-emerald-500/20 text-emerald-300"
                    : item.status === "unmatched"
                    ? "bg-rose-500/5 border border-rose-500/20 text-rose-300"
                    : "bg-slate-800/20 border border-white/5 text-slate-300"
                }`}
              >
                <div>
                  <div className="font-semibold text-slate-200">{item.description}</div>
                  <div className="text-[9px] text-slate-400 uppercase font-mono">
                    {item.id} • {item.date}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono">{item.amount > 0 ? `+$${item.amount}` : `-$${Math.abs(item.amount)}`}</span>
                  {item.status === "matched" && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                  {item.status === "unmatched" && <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bank Feed */}
        <div className="bg-slate-900/40 border border-white/5 rounded-xl p-3">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 border-b border-white/5 pb-1">
            Corporate Bank Transaction Stream
          </div>
          <div className="space-y-1.5">
            {bankFeed.map((item) => (
              <div
                key={item.id}
                className={`p-2 rounded text-[11px] flex justify-between items-center ${
                  item.status === "matched"
                    ? "bg-emerald-500/5 border border-emerald-500/20 text-emerald-300"
                    : item.status === "unmatched"
                    ? "bg-rose-500/5 border border-rose-500/20 text-rose-300"
                    : "bg-slate-800/20 border border-white/5 text-slate-300"
                }`}
              >
                <div>
                  <div className="font-semibold text-slate-200 truncate max-w-[120px]">{item.description}</div>
                  <div className="text-[9px] text-slate-400 uppercase font-mono">
                    {item.id} • {item.date}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono">{item.amount > 0 ? `+$${item.amount}` : `-$${Math.abs(item.amount)}`}</span>
                  {item.status === "matched" && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                  {item.status === "unmatched" && <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal logs panel */}
      <div className="bg-slate-950 border border-white/10 p-3 rounded-xl font-mono text-[10px] text-slate-300 max-h-[140px] overflow-y-auto">
        <div className="text-[9px] uppercase tracking-wider text-slate-500 border-b border-white/5 pb-1 mb-2 flex justify-between">
          <span>Engine Execution Logs</span>
          {isProcessing && <span className="text-cyan-400 animate-pulse">MATCHING ACTIVE</span>}
        </div>
        {logs.length === 0 ? (
          <span className="text-slate-500 py-1 block">Ready for operational execution. Click "Run Auto Match" to start.</span>
        ) : (
          <div className="space-y-1">
            {logs.map((log, index) => (
              <div
                key={index}
                className={
                  log.startsWith("✅")
                    ? "text-emerald-400"
                    : log.startsWith("❌") || log.startsWith("⚠️")
                    ? "text-rose-400 font-bold"
                    : log.startsWith("⚡") || log.startsWith("🏁")
                    ? "text-cyan-400 font-semibold"
                    : "text-slate-400"
                }
              >
                {log}
              </div>
            ))}
          </div>
        )}
      </div>

      {stage === "done" && (
        <div className="p-2.5 rounded-xl bg-orange-500/5 border border-orange-500/20 text-orange-200 text-[10px] flex items-start gap-1.5">
          <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold uppercase font-sans">Automated Insight:</span> Vendor Payment <span className="font-mono font-bold">L002</span> with discrepancy is automatically logged. A matching discrepancy ticket was created in FC Enterprises workflow stream pipeline.
          </div>
        </div>
      )}
    </div>
  );
}
