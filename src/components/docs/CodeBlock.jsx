import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const CodeBlock = ({ language, code, title }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-8 rounded-xl overflow-hidden border border-white/10 bg-[#0D1117] shadow-2xl group relative">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-accent-1/20 to-accent-2/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg -z-10"></div>

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#161B22] border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50 shadow-inner"></div>
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50 shadow-inner"></div>
            <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50 shadow-inner"></div>
          </div>
          {title && (
            <div className="ml-3 px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] font-mono text-text-muted tracking-wide uppercase">
              {title}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-text-muted/50 uppercase font-bold tracking-widest">{language}</span>
          <button 
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-white/10 text-text-muted hover:text-white transition-all active:scale-95"
            title="Copy code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Code */}
      <div className="p-5 overflow-x-auto bg-[#0D1117]">
        <pre className="font-mono text-[13px] leading-relaxed">
          <code className="text-[#E6EDF3]">{code}</code>
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;
