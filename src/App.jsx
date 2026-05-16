import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Search, 
  Link as LinkIcon, 
  FileSearch,
  Waves, 
  Grid,
  AlertTriangle, 
  Skull, 
  RefreshCw,
  CheckCircle2,
  Circle,
  Loader2,
  Smile,
  Frown,
  ChevronRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Share2,
  Disc,
  Settings,
  History,
  BarChart3,
  Zap,
  Music,
  Lock,
  ChevronLeft,
  Menu
} from 'lucide-react';
import { cn, sleep } from './lib/utils';

const STAGES = {
  IDLE: 'idle',
  LEGIT: 'legit',
  SUSPICIOUS: 'suspicious',
  INFECTION: 'infection',
  COMPROMISED: 'compromised',
  RICKROLLED: 'rickrolled',
  CHAOS: 'chaos'
};

const MODULES = [
  { id: 'redirect', label: 'Redirect Analysis', icon: LinkIcon },
  { id: 'metadata', label: 'Metadata Inspection', icon: FileSearch },
  { id: 'audio', label: 'Audio Fingerprinting', icon: Waves },
  { id: 'meme', label: 'Meme Database Crosscheck', icon: Grid },
  { id: 'probability', label: 'Rickroll Probability', icon: Shield },
];

export default function App() {
  const [url, setUrl] = useState('');
  const [stage, setStage] = useState(STAGES.IDLE);
  const [progress, setProgress] = useState(0);
  const [confidence, setConfidence] = useState(100);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('scan');
  const [activeModules, setActiveModules] = useState({});
  const [logs, setLogs] = useState([]);
  const [isInvalid, setIsInvalid] = useState(false);

  const addLog = (text) => {
    setLogs(prev => [`> ${text}`, ...prev].slice(0, 8));
  };

  const currentTheme = stage === STAGES.INFECTION ? 'text-scanPink' : 
                       stage === STAGES.COMPROMISED ? 'text-scanRed' : 
                       stage === STAGES.SUSPICIOUS ? 'text-scanYellow' : 'text-scanGreen';

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url) return;

    // Strict URL Validation
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    if (!urlPattern.test(url)) {
      setIsInvalid(true);
      addLog("ERROR: INVALID SOURCE DETECTED");
      if (navigator.vibrate) navigator.vibrate(200);
      setTimeout(() => setIsInvalid(false), 500);
      return;
    }

    setStage(STAGES.LEGIT);
    addLog("Connecting to link...");
    addLog("Following redirects...");
    
    // Stage 1: Green (0-25%)
    for (let i = 0; i <= 25; i++) {
      setProgress(i);
      if (i === 10) setActiveModules({ redirect: 'complete' });
      if (i === 20) setActiveModules(prev => ({ ...prev, metadata: 'complete' }));
      await sleep(50);
    }
    setConfidence(92.1);

    // Stage 2: Yellow (25-50%)
    await sleep(800);
    setStage(STAGES.SUSPICIOUS);
    addLog("Something feels off...");
    for (let i = 26; i <= 50; i++) {
      setProgress(i);
      setConfidence(c => Math.max(c - 1, 63.4));
      await sleep(60);
    }
    setActiveModules(prev => ({ ...prev, audio: 'scanning' }));

    // Stage 3: Pink (50-75%)
    await sleep(1000);
    setStage(STAGES.INFECTION);
    addLog("Checking commitment level...");
    for (let i = 51; i <= 75; i++) {
      setProgress(i);
      setConfidence(c => Math.max(c - 1.5, 23.7));
      await sleep(80);
    }
    setActiveModules(prev => ({ ...prev, audio: 'warning', meme: 'scanning' }));

    // Stage 4: Red (75-99%)
    await sleep(1200);
    setStage(STAGES.COMPROMISED);
    addLog("SYSTEM OVERRIDE DETECTED");
    for (let i = 76; i <= 99; i++) {
      setProgress(i);
      setConfidence(c => Math.max(c - 2, 0));
      await sleep(100);
    }
    setActiveModules(prev => ({ ...prev, meme: 'warning', probability: 'warning' }));

    // Stage 5: Rickroll
    await sleep(1500);
    setStage(STAGES.RICKROLLED);
  };

  return (
    <div className="min-h-screen bg-background text-zinc-300 font-mono selection:bg-scanGreen selection:text-black overflow-x-hidden relative">
      
      {/* ========================================== */}
      {/* DESKTOP VIEW (md:block hidden)           */}
      {/* ========================================== */}
      <div className="hidden md:block">
        <header className="border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-lg border flex items-center justify-center transition-all duration-500",
                  stage === STAGES.COMPROMISED ? "bg-scanRed/10 border-scanRed/50" : "bg-scanGreen/10 border-scanGreen/50"
                )}>
                  {stage === STAGES.COMPROMISED ? <Skull className="w-6 h-6 text-scanRed" /> : <Smile className={cn("w-6 h-6", currentTheme)} />}
                </div>
                <div>
                  <h1 className="text-xl font-black tracking-tighter text-white uppercase italic">NEVERSAFE</h1>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none">Infinite Rickroll Detector</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setIsAboutOpen(true)} className="px-3 py-1 rounded-full border border-white/10 text-[10px] uppercase font-bold text-zinc-500 hover:text-white transition-all">About</button>
              <div className={cn("flex items-center gap-2 px-3 py-1 rounded-full border bg-black/20", currentTheme.replace('text-', 'border-').replace('text-', 'bg-').replace('text-', 'text-'))}>
                <div className={cn("w-2 h-2 rounded-full animate-pulse", currentTheme.replace('text-', 'bg-'))} />
                <span className="text-[10px] font-bold uppercase">System Status: {stage === STAGES.COMPROMISED ? 'OFFLINE' : stage === STAGES.INFECTION ? 'CORRUPTED' : 'Online'}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-12">
          {stage === STAGES.RICKROLLED ? (
            <div className="space-y-12 text-center">
               <div className="aspect-video w-full max-w-4xl mx-auto rounded-3xl overflow-hidden border-4 border-scanPink shadow-[0_0_100px_rgba(255,0,255,0.2)] relative">
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&controls=0&showinfo=0&autohide=1&loop=1&playlist=dQw4w9WgXcQ" frameBorder="0" allow="autoplay" className="scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                  <h2 className="absolute top-12 left-0 right-0 text-6xl font-black text-white italic glitch-text tracking-tighter">NEVER GONNA GIVE YOU UP</h2>
               </div>
               <button onClick={() => window.location.reload()} className="px-10 py-5 bg-zinc-900 border border-white/10 rounded-full font-black tracking-widest text-sm hover:bg-zinc-800 transition-all uppercase">Roll Again?</button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-8">
                <div className={cn("bg-zinc-900/30 border rounded-3xl p-8 relative overflow-hidden group transition-all", isInvalid ? "border-scanRed" : "border-white/5")}>
                  <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic mb-8">Rickroll Detection System</h2>
                  <form onSubmit={handleScan} className={cn("relative transition-all", isInvalid && "animate-shake")}>
                    <input 
                      value={url} 
                      onChange={e => {
                        setUrl(e.target.value);
                        if (isInvalid) setIsInvalid(false);
                      }} 
                      placeholder="https://..." 
                      className={cn(
                        "w-full bg-black/50 border rounded-xl py-5 px-6 text-white text-sm transition-all",
                        isInvalid ? "border-scanRed" : "border-white/10"
                      )} 
                    />
                    <button type="submit" disabled={stage !== STAGES.IDLE} className="absolute right-2 top-2 bottom-2 px-10 bg-scanGreen text-black font-black italic rounded-lg disabled:grayscale">SCAN</button>
                  </form>
                </div>
                <div className="grid grid-cols-2 gap-8">
                   <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-8 space-y-6">
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Scan Modules</h3>
                      {MODULES.map(m => (
                        <div key={m.id} className="flex items-center justify-between text-[11px] font-bold">
                           <div className="flex items-center gap-3"><m.icon className={cn("w-4 h-4", activeModules[m.id] ? currentTheme : "text-zinc-800")} /> <span className={activeModules[m.id] ? "text-zinc-200" : "text-zinc-700"}>{m.label}</span></div>
                           <span className={cn("uppercase text-[9px]", activeModules[m.id] ? currentTheme : "text-zinc-900")}>[{activeModules[m.id] || 'PENDING'}]</span>
                        </div>
                      ))}
                   </div>
                   <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center relative">
                      <svg className="w-48 h-48 -rotate-90">
                        <circle cx="96" cy="96" r="80" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/5" />
                        <motion.circle cx="96" cy="96" r="80" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray={502.6} animate={{ strokeDashoffset: 502.6 - (502.6 * progress) / 100 }} className={currentTheme} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center"><span className={cn("text-4xl font-black tracking-tighter", currentTheme)}>{progress}%</span></div>
                   </div>
                </div>
              </div>
              <div className="lg:col-span-4 space-y-8">
                <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-8 h-[340px] font-mono text-[11px] space-y-2 overflow-hidden">
                   {logs.map((log, i) => <div key={i} className={i === 0 ? currentTheme : "text-zinc-600"}>{log}</div>)}
                </div>
                <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-8">
                   <div className="flex justify-between items-end mb-6">
                      <div><div className={cn("text-4xl font-black tracking-tighter", currentTheme)}>{confidence.toFixed(1)}%</div><p className="text-[10px] text-zinc-500 uppercase">AI Confidence</p></div>
                      {confidence > 50 ? <Smile className={cn("w-10 h-10", currentTheme)} /> : <Frown className={cn("w-10 h-10 text-scanRed")} />}
                   </div>
                   <div className="flex gap-1 h-8 items-end">
                      {[1,2,3,4,5,6].map(b => <div key={b} className={cn("flex-1 rounded-sm", (confidence / 16.6) >= b ? currentTheme.replace('text-', 'bg-') : "bg-white/5")} style={{ height: `${b * 16.6}%` }} />)}
                   </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================== */}
      {/* MOBILE VIEW (block md:hidden)             */}
      {/* ========================================== */}
      <div className="md:hidden">
        <header className="px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className={cn("w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-500", stage === STAGES.COMPROMISED ? "border-scanRed bg-scanRed/10" : "border-scanGreen/20 bg-scanGreen/10")}>
              {stage === STAGES.COMPROMISED ? <Skull className="w-5 h-5 text-scanRed" /> : <Smile className="w-5 h-5 text-scanGreen" />}
            </div>
            <div><h1 className="text-sm font-black tracking-tighter text-white">NEVERSAFE</h1><p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest leading-none">Infinite Rickroll Detector</p></div>
          </div>
          <button onClick={() => setIsAboutOpen(true)}><Menu className="w-5 h-5 text-zinc-500" /></button>
        </header>

        <main className="px-6 py-2 pb-32">
          <AnimatePresence mode="wait">
            {stage === STAGES.IDLE && (
              <motion.div key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Rickroll Detection System</h2>
                <div className={cn("p-4 rounded-2xl bg-zinc-900/50 border transition-all", isInvalid ? "border-scanRed" : "border-white/5")}>
                  <form onSubmit={handleScan} className={cn("space-y-4 transition-all", isInvalid && "animate-shake")}>
                    <input 
                      value={url} 
                      onChange={e => {
                        setUrl(e.target.value);
                        if (isInvalid) setIsInvalid(false);
                      }} 
                      placeholder="https://..." 
                      className={cn(
                        "w-full bg-black/50 border rounded-xl py-3 px-4 text-xs transition-all",
                        isInvalid ? "border-scanRed" : "border-white/10"
                      )} 
                    />
                    <button type="submit" className="w-full py-4 bg-scanGreen text-black font-black italic rounded-xl shadow-[0_0_20px_rgba(0,255,65,0.2)]">SCAN LINK</button>
                  </form>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-900/50 border border-white/5 space-y-3">
                  <div className="flex justify-between items-center"><span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">System Status</span><div className="w-2 h-2 rounded-full bg-scanGreen animate-pulse" /></div>
                  <p className="text-xs font-bold text-white">All engines operational</p>
                </div>
              </motion.div>
            )}

            {(stage === STAGES.LEGIT || stage === STAGES.SUSPICIOUS || stage === STAGES.INFECTION) && (
              <motion.div key="scanning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="text-center space-y-4 pt-4">
                  <h2 className={cn("text-lg font-black tracking-widest uppercase italic transition-colors", currentTheme)}>{stage === STAGES.INFECTION ? 'DEEP SCANNING....' : 'ANALYZING LINK....'}</h2>
                  <div className="relative inline-block">
                    <svg className="w-40 h-40 -rotate-90">
                      <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/5" />
                      <motion.circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray={439.8} animate={{ strokeDashoffset: 439.8 - (439.8 * progress) / 100 }} className={cn("transition-colors duration-500", currentTheme)} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-3xl font-black text-white">{progress}%</span></div>
                  </div>
                </div>

                <div className="space-y-3 font-mono text-[10px]">
                  {[
                    { label: 'Checking redirects...', done: progress > 10 },
                    { label: 'Analyzing metadata...', done: progress > 30 },
                    { label: 'Audio fingerprinting...', done: progress > 60, scanning: progress <= 70 && progress > 60 },
                    { label: 'Meme pattern matching...', done: false },
                    { label: 'Calculating probability...', done: false },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center px-4 py-2 bg-zinc-900/30 rounded-lg border border-white/5">
                      <div className="flex items-center gap-3">
                        <ChevronRight className="w-3 h-3 text-zinc-700" />
                        <span className={item.done ? "text-zinc-500" : "text-zinc-300"}>{item.label}</span>
                      </div>
                      {item.done ? <CheckCircle2 className="w-3 h-3 text-scanGreen" /> : item.scanning ? <Loader2 className="w-3 h-3 text-scanYellow animate-spin" /> : <Circle className="w-3 h-3 text-zinc-800" />}
                    </div>
                  ))}
                </div>

                {stage === STAGES.INFECTION ? (
                  <div className="p-4 rounded-2xl bg-scanPink/5 border border-scanPink/20 space-y-3 italic text-xs text-scanPink/80 animate-pulse">
                    <p>This link... feels familiar.</p><p>We know the rules. And so do I.</p><p className="font-black text-scanPink">Never gonna...</p>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-zinc-900/50 border border-white/5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold uppercase text-zinc-500 tracking-widest">AI Confidence</span>
                      <span className={cn("text-lg font-black transition-colors", currentTheme)}>{confidence.toFixed(1)}%</span>
                    </div>
                    <div className="flex gap-1 h-6 items-end">
                      {[1, 2, 3, 4, 5, 6, 7].map(i => (
                        <div key={i} className={cn("flex-1 rounded-sm transition-all duration-500", (confidence / 14.2) >= i ? currentTheme.replace('text-', 'bg-') : "bg-zinc-800")} style={{ height: `${i * 14}%` }} />
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {stage === STAGES.COMPROMISED && (
              <motion.div key="compromised" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 py-10 text-center">
                <h2 className="text-xl font-black text-scanRed tracking-widest uppercase italic">SYSTEM COMPROMISED</h2>
                <Skull className="w-40 h-40 text-scanRed animate-pulse mx-auto" />
                <button className="w-full py-4 bg-scanRed text-white font-black italic rounded-xl">THERE'S NO ESCAPE</button>
              </motion.div>
            )}

            {stage === STAGES.RICKROLLED && (
              <motion.div key="player" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pt-4">
                <h2 className="text-lg font-black text-scanPink italic">NEVER GONNA GIVE YOU UP</h2>
                <div className="aspect-square w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0&controls=0&showinfo=0" frameBorder="0" allow="autoplay" className="scale-150" />
                </div>
                <div className="flex justify-center items-center gap-10 py-4">
                  <SkipBack className="w-6 h-6 text-zinc-500" />
                  <div className="w-16 h-16 rounded-full bg-scanPink flex items-center justify-center"><Pause className="w-8 h-8 text-black fill-black" /></div>
                  <SkipForward className="w-6 h-6 text-zinc-500" />
                </div>
                <button onClick={() => setStage(STAGES.CHAOS)} className="w-full py-4 bg-zinc-900 border border-scanPink/30 text-scanPink font-black italic rounded-xl">ENTER CHAOS MODE</button>
              </motion.div>
            )}

            {stage === STAGES.CHAOS && (
              <motion.div key="chaos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[100] bg-cyan-900/20 backdrop-blur-xl flex flex-col items-center justify-center p-8 space-y-12">
                <Zap className="w-32 h-32 text-cyan-400 animate-spin-slow" />
                <h3 className="text-4xl font-black text-white italic tracking-tighter">RICKROLLED</h3>
                <button onClick={() => window.location.reload()} className="w-full py-4 bg-zinc-900 border border-scanPink/50 text-scanPink font-black rounded-xl italic tracking-tighter uppercase">Roll Again?</button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Global Overlays */}
      {(stage === STAGES.INFECTION || stage === STAGES.COMPROMISED) && <div className="fixed inset-0 pointer-events-none z-[110] noise opacity-10" />}
      
      {/* About Modal */}
      <AnimatePresence>
        {isAboutOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md" onClick={() => setIsAboutOpen(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} className="max-w-md w-full bg-zinc-900 border border-white/10 rounded-3xl p-8 space-y-6 relative overflow-hidden" onClick={e => e.stopPropagation()}>
              <h2 className="text-xl font-black text-white uppercase italic tracking-tighter">The Experiment</h2>
              <div className="space-y-4 text-zinc-400 text-[10px] leading-relaxed font-mono">
                <p>NeverSafe is an experimental project from <span className="text-scanGreen font-bold">Aura360 Labs</span> exploring emotionally reactive interfaces.</p>
                <p>Our goal is to study how users respond to evolving digital experiences that blur the line between utility, humor, and interaction design.</p>
                <p>Thank you for being part of the experiment. 💚</p>
              </div>
              <div className="space-y-3">
                <a 
                  href="https://labs.aura360studio.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                >
                  <div className="space-y-1 text-left">
                    <div className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Aura Labs</div>
                    <div className="text-[10px] font-bold text-white">Explore Procedural Interfaces</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-scanGreen transition-colors" />
                </a>

                <a 
                  href="https://aura360studio.com/showcase" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                >
                  <div className="space-y-1 text-left">
                    <div className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Project Info</div>
                    <div className="text-[10px] font-bold text-white">Powered By Aura360studio</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-scanGreen transition-colors" />
                </a>
              </div>
              <button onClick={() => setIsAboutOpen(false)} className="w-full py-3 bg-zinc-800 border border-white/10 rounded-xl text-[10px] font-bold uppercase text-zinc-500 tracking-widest transition-all hover:text-white">Close Protocol</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
