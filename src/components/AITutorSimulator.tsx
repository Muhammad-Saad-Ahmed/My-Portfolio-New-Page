import React, { useState } from "react";
import { MessageSquare, User, Bot, Sparkles, RefreshCw } from "lucide-react";

interface Message {
  role: "system" | "user" | "assistant";
  content: string;
}

export default function AITutorSimulator() {
  const [topic, setTopic] = useState<"sql" | "prompts" | "normalization">("sql");
  const [chatLog, setChatLog] = useState<Message[]>([
    {
      role: "assistant",
      content: "👋 Greetings! I am your PO-101 Socratic Teaching Assistant. Let's master relational database architecture! Which database query vector would you like to explore first? Select a topic above."
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const startTopic = (selectedTopic: "sql" | "prompts" | "normalization") => {
    setTopic(selectedTopic);
    setActiveStep(1);
    setChatLog([
      {
        role: "assistant",
        content: `👋 Ready! Let's examine ${
          selectedTopic === "sql"
            ? "Database Joins"
            : selectedTopic === "prompts"
            ? "Multi-shot Context Engineering"
            : "Data Normalization"
        }.`
      }
    ]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      if (selectedTopic === "sql") {
        setChatLog((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "💡 Imagine you have an FC Enterprises internal Sales Sheet (with transaction rows) and a Client Contacts list. Both sheets have a Client ID column. How can you combine them to find the email of the customer who bought transaction L001?"
          }
        ]);
      } else if (selectedTopic === "prompts") {
        setChatLog((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "💡 Prompt engineering isn't about whispering. To get perfect JSON schemas, we must structure constraints. Why do you think wrapping instructions inside structured <tags> </tags> helps an LLM identify strict system boundaries?"
          }
        ]);
      } else {
        setChatLog((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "💡 Data Normalization is about removing data obesity. If you save the customer's full address in every single invoice row, why is that highly inefficient for data analysis?"
          }
        ]);
      }
    }, 800);
  };

  const handleUserResponse = (answer: string, feedback: string, nextStepContent: string) => {
    setChatLog((prev) => [...prev, { role: "user", content: answer }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setChatLog((prev) => [
        ...prev,
        { role: "assistant", content: `${feedback}\n\n${nextStepContent}` }
      ]);
      setActiveStep((prev) => prev + 1);
    }, 1000);
  };

  const getOptions = () => {
    if (activeStep === 1) {
      if (topic === "sql") {
        return [
          {
            label: "Match them on the unique Client ID",
            feedback: "🎯 Correct! That's precisely our matching key. It maps the ledger records in sheet A with corresponding CRM contact emails in sheet B.",
            next: "Next step: If you run an INNER JOIN on this key, what happens to customer accounts in sheet B who don't have any matching sales rows in sheet A? Do they show up?"
          },
          {
            label: "Eyeball both sheets and copy-paste",
            feedback: "⚠️ While manual, that creates massive overhead and is prone to human error—especially with 20,000 corporate rows! We want structured automation.",
            next: "Try linking them mathematically. If both sheets share 'Client ID', how does a SQL database automatically reconcile them?"
          }
        ];
      } else if (topic === "prompts") {
        return [
          {
            label: "Tags separate system code from user data",
            feedback: "🎯 Spot on! XML tags separate the context instructions from raw search files or prompt injection payloads, preventing standard LLM confusion.",
            next: "Question: If you want to force the LLM to output ONLY JSON with no conversational conversational fluff, what is the best strategy?"
          },
          {
            label: "It just looks prettier for humans",
            feedback: "🎨 It does, but LLMs parsing data depend on clear syntax markup tokens to understand formatting boundaries, not visual appeal.",
            next: "Let's re-examine tags. Why do structured boundaries prevent prompt injection?"
          }
        ];
      } else {
        return [
          {
            label: "It duplicates data and causes sync errors",
            feedback: "🎯 Absolutely! If a client changes their address, you'd have to manually update thousands of old sales rows, causing massive invoice integrity cracks.",
            next: "Question: In relational models, where should the client address be stored instead to achieve 3rd Normal Form?"
          },
          {
            label: "It takes too much time to type in Excel",
            feedback: "⚠️ True, but the structural core issue is data database redundancy. If address data changes, stale entries will remain mismatched.",
            next: "Let's recompute. Why is data redundancy harmful?"
          }
        ];
      }
    } else if (activeStep === 2) {
      return [
        {
          label: "Reset/Explore Another Architectural Vector",
          isReset: true
        }
      ];
    }
    return [];
  };

  const resetChat = () => {
    setActiveStep(0);
    setChatLog([
      {
        role: "assistant",
        content: "👋 Socratic assistant rebooted. Choose an analytical vector to begin!"
      }
    ]);
  };

  return (
    <div className="w-full bg-slate-950/60 border border-white/5 p-4 rounded-xl flex flex-col gap-3">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div className="flex items-center gap-1.5">
          <Bot className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-medium text-slate-300">SOCRATIC TEACHING SIMULATOR</span>
        </div>
        <button
          onClick={resetChat}
          id="tutor-reset-btn"
          className="text-[10px] font-mono hover:text-white text-slate-400 cursor-pointer flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" /> RESET
        </button>
      </div>

      {/* Mini tabs */}
      <div className="grid grid-cols-3 gap-1">
        <button
          onClick={() => startTopic("sql")}
          id="tutor-tab-sql"
          className={`px-2 py-1 text-[10px] font-mono rounded border transition cursor-pointer ${
            topic === "sql" && activeStep > 0
              ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/20"
              : "bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/10"
          }`}
        >
          SQL JOINS
        </button>
        <button
          onClick={() => startTopic("prompts")}
          id="tutor-tab-prompts"
          className={`px-2 py-1 text-[10px] font-mono rounded border transition cursor-pointer ${
            topic === "prompts" && activeStep > 0
              ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/20"
              : "bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/10"
          }`}
        >
          PROMPT STRUCT
        </button>
        <button
          onClick={() => startTopic("normalization")}
          id="tutor-tab-normalization"
          className={`px-2 py-1 text-[10px] font-mono rounded border transition cursor-pointer ${
            topic === "normalization" && activeStep > 0
              ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/20"
              : "bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/10"
          }`}
        >
          DATA NORMALIZATION
        </button>
      </div>

      {/* Conversational Screen */}
      <div className="bg-slate-950 p-3 rounded-lg border border-white/5 space-y-3 h-[180px] overflow-y-auto font-sans text-xs">
        {chatLog.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-2 items-start ${
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] flex-shrink-0 ${
                msg.role === "user"
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-400/30"
                  : "bg-cyan-500/10 text-cyan-400 border border-cyan-400/30"
              }`}
            >
              {msg.role === "user" ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
            </div>
            <div
              className={`p-2.5 rounded-lg max-w-[85%] leading-relaxed ${
                msg.role === "user"
                  ? "bg-indigo-500/10 text-indigo-200 border border-indigo-500/15"
                  : "bg-slate-900 text-slate-300 border border-white/5"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2 items-center text-[10px] text-slate-500 font-mono pl-7">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-75"></span>
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-150"></span>
            <span>TUTOR PARSING OUTLINE...</span>
          </div>
        )}
      </div>

      {/* Interaction buttons */}
      <div className="space-y-1.5 mt-1">
        {getOptions().map((opt, i) => (
          <button
            key={i}
            onClick={() => {
              if (opt.isReset) {
                resetChat();
              } else {
                handleUserResponse(opt.label || "", opt.feedback || "", opt.next || "");
              }
            }}
            id={`tutor-interactive-ans-btn-${i}`}
            className="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-850 active:bg-cyan-500 hover:text-white active:text-slate-950 border border-white/5 rounded-lg text-[11px] font-mono text-slate-300 cursor-pointer transition-all flex items-center justify-between"
          >
            <span>{opt.label}</span>
            <Sparkles className="w-3 h-3 text-cyan-400 opacity-60" />
          </button>
        ))}
      </div>
    </div>
  );
}
