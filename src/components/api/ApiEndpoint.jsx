import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

const ApiEndpoint = ({ endpoint }) => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id={endpoint.id} className="scroll-mt-32 group">
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Docs */}
        <div className="space-y-6 order-2 lg:order-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`px-3 py-1 rounded-md text-xs font-bold font-mono uppercase tracking-wider ${
              endpoint.method === 'POST' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
              endpoint.method === 'GET' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
              endpoint.method === 'DELETE' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
              'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
            }`}>
              {endpoint.method}
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-white">{endpoint.title}</h2>
          </div>
          
          <div className="font-mono text-xs lg:text-sm text-text-muted bg-[#0F1419] px-4 py-3 rounded-xl border border-white/10 flex items-center justify-between group-hover:border-white/20 transition-colors">
            <span className="truncate mr-4">{endpoint.path}</span>
            <button 
              onClick={() => handleCopy(endpoint.path, `path-${endpoint.id}`)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
              title="Copy path"
            >
              {copiedId === `path-${endpoint.id}` ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <p className="text-text-muted leading-relaxed text-base lg:text-lg">
            {endpoint.desc}
          </p>

          {endpoint.params && (
            <div className="space-y-4 pt-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent-1"></span>
                Parameters
              </h3>
              <div className="border border-white/10 rounded-xl overflow-hidden bg-[#0F1419]/50">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm min-w-[500px]">
                    <thead className="bg-white/5 text-text-primary border-b border-white/5">
                      <tr>
                        <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Name</th>
                        <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Type</th>
                        <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {endpoint.params.map((param, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-3 font-mono text-accent-1 font-medium">
                            {param.name}
                            {param.required && <span className="ml-2 text-red-400 text-[10px] uppercase bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">Req</span>}
                          </td>
                          <td className="px-4 py-3 text-text-muted font-mono text-xs">{param.type}</td>
                          <td className="px-4 py-3 text-text-muted">{param.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Code Example */}
        <div className="relative order-1 lg:order-2">
          <div className="lg:sticky lg:top-32">
            <div className="bg-[#0D1117] rounded-2xl border border-white/10 shadow-2xl overflow-hidden ring-1 ring-white/5">
              
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#161B22] border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                  </div>
                  <div className="h-4 w-px bg-white/10 mx-2"></div>
                  <span className="text-xs font-mono text-text-muted flex items-center gap-1.5">
                    <Terminal className="w-3 h-3" />
                    Response
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20">
                    200 OK
                  </span>
                  <button 
                    onClick={() => handleCopy(JSON.stringify(endpoint.response, null, 2), `code-${endpoint.id}`)}
                    className="text-text-muted hover:text-white transition-colors"
                    title="Copy response"
                  >
                    {copiedId === `code-${endpoint.id}` ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Code Block */}
              <div className="p-0 overflow-x-auto custom-scrollbar bg-[#0D1117]">
                <pre className="font-mono text-sm p-4 leading-relaxed">
                  <code className="language-json block">
                    {JSON.stringify(endpoint.response, null, 2).split('\n').map((line, i) => (
                      <div key={i} className="table-row">
                        <span className="table-cell text-right pr-4 select-none text-white/20 text-xs w-8">{i + 1}</span>
                        <span className="table-cell text-[#E1E4E8]">
                          {line.replace(/"([^"]+)":/g, '<span class="text-[#79C0FF]">$1</span>:')
                               .replace(/: "([^"]+)"/g, ': <span class="text-[#A5D6FF]">"$1"</span>')
                               .replace(/: ([0-9]+)/g, ': <span class="text-[#D2A8FF]">$1</span>')
                               .replace(/: (true|false)/g, ': <span class="text-[#FF7B72]">$1</span>')
                               .replace(/null/g, '<span class="text-[#FF7B72]">null</span>')
                               .split(/<span class="([^"]+)">([^<]+)<\/span>/g).map((part, idx) => {
                                  if (idx % 3 === 0) return part;
                                  // if (idx % 3 === 1) return <span key={idx} className={part}>{arguments[idx+1]}</span>; // This logic is flawed for React render, using simple coloring instead
                                  return null;
                               })
                          }
                          {/* Simple syntax highlighting fallback since regex replace in JSX is messy */}
                          <span dangerouslySetInnerHTML={{ __html: line
                            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                            .replace(/"([^"]+)":/g, '<span class="text-[#79C0FF] font-semibold">"$1"</span>:')
                            .replace(/: "([^"]+)"/g, ': <span class="text-[#A5D6FF]">"$1"</span>')
                            .replace(/: ([0-9]+)/g, ': <span class="text-[#D2A8FF]">$1</span>')
                            .replace(/: (true|false)/g, ': <span class="text-[#FF7B72]">$1</span>')
                          }} />
                        </span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
            
            {/* Decorative Glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-br from-accent-1/20 to-accent-2/20 blur-2xl rounded-2xl -z-10 opacity-50"></div>
          </div>
        </div>

      </div>
      
      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mt-16 lg:mt-24"></div>
    </section>
  );
};

export default ApiEndpoint;
