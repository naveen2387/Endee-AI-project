import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import {
  Upload, FileText, Search, Send, Database, Loader2,
  Cpu, Sparkles, LayoutGrid, MessageSquare, ExternalLink,
  Info, ShieldCheck, Zap, Monitor, Activity, Radio, Lock,
  Layers, MoreVertical, Terminal, TrendingUp, Lightbulb
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function App() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Neural Link Established. System running on Endee Vector Substrate. Meta-intelligence extraction active."
    }
  ]);
  const [query, setQuery] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchMode, setSearchMode] = useState('chat');
  const [ingestedFiles, setIngestedFiles] = useState([]);
  const [sysStats, setSysStats] = useState({
    index_name: "brainvault_docs",
    dimensions: 384,
    precision: "INT8D",
    engine: "Endee Vector Core",
    optimization: "Cosine Similarity"
  });

  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
    fetchStats();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API_URL}/system-stats`);
      setSysStats(res.data);
    } catch (err) {
      console.error("Stats fetch failed", err);
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axios.post(`${API_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const intelligence = res.data.intelligence || {};

      setIngestedFiles(prev => [...prev, {
        name: file.name,
        chunks: res.data.chunks_ingested,
        date: new Date().toLocaleDateString(),
        intelligence: intelligence
      }]);

      setMessages(prev => [...prev, {
        role: 'assistant',
        text: `**Data Synchronized: ${file.name}**\n\n**Summary:** ${intelligence.summary || 'N/A'}\n\n**Key Themes:** ${intelligence.keywords ? intelligence.keywords.join(', ') : 'N/A'}`,
        suggestions: intelligence.suggestions
      }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', text: 'Synchronization Fault. Link to vector engine interrupted.' }]);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSearch = async (userQuery) => {
    const finalQuery = typeof userQuery === 'string' ? userQuery : query;
    if (!finalQuery.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: finalQuery }]);
    setQuery('');
    setIsSearching(true);

    try {
      if (searchMode === 'chat') {
        const res = await axios.post(`${API_URL}/query`, { query: finalQuery });
        setMessages(prev => [...prev, { role: 'assistant', text: res.data.answer, sources: res.data.sources }]);
      } else {
        const res = await axios.post(`${API_URL}/search`, { query: finalQuery });
        const results = res.data.results;
        setMessages(prev => [...prev, {
          role: 'assistant',
          text: `Retrieved **${results.length}** relevant knowledge fragments:`,
          searchResults: results
        }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', text: 'Cognitive Engine Timeout.' }]);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden font-sans selection:bg-primary/30 selection:text-white">
      <div className="bg-mesh"></div>
      <div className="bg-dot-pattern"></div>

      <div className="max-w-[1600px] mx-auto p-4 md:p-8 flex flex-col items-center min-h-screen">

        {/* Header */}
        <header className="w-full flex flex-col lg:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-5 group cursor-pointer">
            <div className="relative w-16 h-16 bg-slate-900 border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl group-hover:border-primary/50 transition-colors duration-500">
              <Database className="w-8 h-8 text-primary animate-pulse-slow" />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-gradient-premium">BrainVault</h1>
              <div className="flex items-center gap-3 mt-1.5 font-bold">
                <Radio className="w-3 h-3 text-emerald-500 animate-pulse" />
                <span className="text-[10px] text-slate-500 tracking-[0.3em] uppercase">Endee Intelligence Core</span>
              </div>
            </div>
          </div>

          <div className="flex p-1.5 bg-slate-950/60 backdrop-blur-3xl border border-white/5 rounded-3xl shadow-2xl">
            <button onClick={() => setSearchMode('chat')} className={`nav-pill ${searchMode === 'chat' ? 'bg-primary/20 text-primary shadow-glow ring-1 ring-primary/30' : 'text-slate-400 hover:text-white'}`}>
              <MessageSquare className="w-4 h-4" /> Cognitive Link
            </button>
            <button onClick={() => setSearchMode('search')} className={`nav-pill ${searchMode === 'search' ? 'bg-primary/20 text-primary shadow-glow ring-1 ring-primary/30' : 'text-slate-400 hover:text-white'}`}>
              <Zap className="w-4 h-4" /> Vector Analysis
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-6 p-4 bg-slate-900/40 border border-white/5 rounded-3xl backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">Security Status</p>
                <div className="flex items-center gap-1.5 mt-1 text-primary">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-bold">Endee-Verified</span>
                </div>
              </div>
              <a href="https://github.com/EndeeLabs/endee" target="_blank" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5">
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <main className="w-full grid grid-cols-1 xl:grid-cols-[340px_1fr_300px] gap-8 flex-1 h-[calc(100vh-280px)] min-h-[600px]">

          {/* Left Panel: Archives & Auto-Intelligence */}
          <section className="glass-card flex flex-col p-8 overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 text-primary" />
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Vault History</h2>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              <AnimatePresence>
                {ingestedFiles.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 opacity-30 text-center">
                    <Database className="w-10 h-10 mb-4" />
                    <p className="text-[10px] font-black uppercase">Archives Empty</p>
                  </div>
                ) : (
                  ingestedFiles.map((f, i) => (
                    <div key={i} className="p-5 bg-slate-900/40 border border-white/5 rounded-3xl space-y-3">
                      <div className="flex gap-3">
                        <FileText className="w-4 h-4 text-primary" />
                        <p className="text-sm font-bold truncate text-slate-100">{f.name}</p>
                      </div>
                      {f.intelligence?.keywords && (
                        <div className="flex flex-wrap gap-1.5">
                          {f.intelligence.keywords.map((k, idx) => (
                            <span key={idx} className="text-[8px] px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-md font-black uppercase">{k}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5">
              <input type="file" ref={fileInputRef} className="hidden" onChange={handleUpload} accept=".txt,.md,.pdf" />
              <button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="premium-button w-full flex items-center justify-center gap-3">
                {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
                Ingest Stream
              </button>
            </div>
          </section>

          {/* Center Panel: Quantum Chat */}
          <section className="glass-card flex flex-col overflow-hidden relative">
            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xl ${msg.role === 'assistant' ? 'bg-slate-950 border border-white/10 text-primary' : 'bg-gradient-to-br from-primary to-secondary text-white'}`}>
                      {msg.role === 'assistant' ? <Cpu className="w-6 h-6" /> : <div className="w-2 h-2 rounded-full bg-white animate-ping" />}
                    </div>
                    <div className={`flex flex-col gap-3 max-w-[85%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                      <div className={msg.role === 'assistant' ? 'chat-bubble-ai' : 'chat-bubble-user'}>
                        <p className="text-[15px] leading-relaxed whitespace-pre-wrap font-medium">{msg.text}</p>

                        {/* Auto-Suggested Questions */}
                        {msg.suggestions && msg.suggestions.length > 0 && (
                          <div className="mt-6 pt-6 border-t border-white/5 space-y-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Lightbulb className="w-3.5 h-3.5 text-orange-400" />
                              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Inferred Queries</span>
                            </div>
                            <div className="flex flex-col gap-2">
                              {msg.suggestions.map((s, idx) => (
                                <button key={idx} onClick={() => handleSearch(s)} className="text-left p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-bold transition-all hover:scale-[1.01]">
                                  {s}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Search Results */}
                        {msg.searchResults && (
                          <div className="mt-8 space-y-4">
                            {msg.searchResults.map((res, idx) => (
                              <div key={idx} className="p-6 bg-slate-950/60 border border-white/5 rounded-3xl">
                                <p className="text-slate-300 italic text-sm mb-4 leading-relaxed">"{res.text}"</p>
                                <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                  <span className="text-primary">{res.source}</span>
                                  <span className="text-emerald-500">Match Resonance: {(res.score * 100).toFixed(1)}%</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {msg.sources && msg.sources.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-white/5 flex gap-2">
                            {msg.sources.map((s, idx) => (
                              <span key={idx} className="text-[9px] px-2.5 py-1 bg-slate-950/80 rounded-lg border border-white/5 text-slate-500 font-black uppercase">{s}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={chatEndRef} />
            </div>

            <div className="p-8 bg-slate-950/40 border-t border-white/5">
              <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="relative max-w-5xl mx-auto flex gap-4">
                <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Consult the vault..." className="input-premium" disabled={isSearching} />
                <button type="submit" disabled={!query.trim() || isSearching} className="premium-button px-8">
                  {isSearching ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
                </button>
              </form>
            </div>
          </section>

          {/* Right Panel: Advanced Diagnostics */}
          <section className="hidden xl:flex flex-col gap-8">
            <div className="glass-card p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <Terminal className="w-10 h-10" />
              </div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Engine Telemetry</h3>
              <div className="space-y-6">
                <div className="p-4 bg-white/5 rounded-2xl space-y-2 border border-white/5">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Index Mapping</p>
                  <p className="text-sm font-bold truncate text-primary uppercase">{sysStats.index_name}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl space-y-2 border border-white/5">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Dimensionality</p>
                  <p className="text-sm font-bold text-white">{sysStats.dimensions} HD Vectors</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl space-y-2 border border-white/5">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Quantization</p>
                  <p className="text-sm font-bold text-emerald-400 uppercase">{sysStats.precision}</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 flex-1 flex flex-col justify-center items-center text-center space-y-8 bg-gradient-to-b from-transparent to-primary/5">
              <div className="relative w-32 h-32 border-2 border-primary/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-12 h-12 text-primary animate-pulse" />
                <div className="absolute inset-0 bg-primary/10 blur-3xl animate-pulse-slow"></div>
              </div>
              <div className="space-y-2">
                <p className="text-[11px] font-black uppercase text-primary tracking-widest leading-none">Intelligence Online</p>
                <p className="text-[10px] font-bold text-slate-500 max-w-[180px]">Optimizing RAG retrieval paths via Endee Vector Engine.</p>
              </div>
            </div>
          </section>
        </main>

        <footer className="w-full mt-10 py-6 border-t border-white/5 flex justify-between items-center text-[9px] font-black text-slate-600 uppercase tracking-[0.4em]">
          <p>© 2026 BrainVault • Intel by Endee Labs</p>
          <div className="flex gap-8">
            <span className="hover:text-primary transition-colors cursor-pointer">Security</span>
            <span className="hover:text-primary transition-colors cursor-pointer">API Docs</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
