'use client'
import React, { useState } from 'react'
import { ArrowRight, Code, Shield, Zap, Terminal, Activity, Wallet, Cpu, Server } from 'lucide-react'
import { MatrixShader } from '@/components/MatrixShader'

export default function LandingPage() {
  const [queryCount, setQueryCount] = useState(1000)
  const walletAddr = "4BUeoW8fv4GpT9RgeqLT58pW88T8tRFdur5KAFVTSRSf"

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-mono">
      <MatrixShader />
      
      {/* HEADER */}
      <nav className="border-b-4 border-white p-6 flex justify-between items-center bg-black sticky top-0 z-50">
        <h1 className="text-5xl font-black tracking-tighter">CHORUS//</h1>
        <div className="hidden md:flex gap-10 items-center">
          <a href="#" className="hover:line-through uppercase font-bold text-lg">SYSTEMS</a>
          <a href="#" className="hover:line-through uppercase font-bold text-lg">UPTIME</a>
          <a href="#" className="hover:line-through uppercase font-bold text-lg">RESOURCES</a>
          <button className="bg-white text-black px-6 py-2 border-2 border-white hover:bg-black hover:text-white transition-all font-black uppercase shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-none translate-y-0 active:translate-y-[4px]">
            AUTH_LOGIN
          </button>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto p-6 space-y-24 py-20">
        
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-4 border-white">
          <div className="lg:col-span-8 p-12 border-b-4 lg:border-b-0 lg:border-r-4 border-white flex flex-col justify-center bg-black">
            <div className="mb-6 inline-block bg-white text-black px-4 py-1 text-sm font-bold uppercase tracking-widest animate-pulse">
              [ STATUS: ONLINE_OPERATIONAL ]
            </div>
            <h2 className="text-7xl md:text-9xl font-black leading-[0.8] mb-8 uppercase tracking-tighter">
              PAY_PER_QUERY<br/>
              <span className="text-stroke-white text-transparent">SOLANA_API</span>
            </h2>
            <p className="text-2xl text-zinc-400 mb-10 max-w-2xl leading-tight border-l-8 border-white pl-6">
              ZERO MONTHLY RENT. ZERO LOCK-IN. PAY ONLY FOR THE DATA YOU CONSUME VIA INSTANT ON-CHAIN SETTLEMENT.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="bg-white text-black px-12 py-5 text-2xl font-black flex items-center gap-4 hover:bg-zinc-300 transition-all shadow-[8px_8px_0px_0px_rgba(100,100,100,1)] active:translate-y-1 active:shadow-none uppercase">
                INIT_SESSION <ArrowRight size={32} />
              </button>
              <button className="border-4 border-white px-12 py-5 text-2xl font-black hover:bg-white hover:text-black transition-all shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] active:translate-y-1 active:shadow-none uppercase">
                READ_DOCS
              </button>
            </div>
          </div>
          <div className="lg:col-span-4 bg-zinc-900 p-8 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 p-2 opacity-20">
               <Server size={200} strokeWidth={1} />
            </div>
            <div className="z-10">
              <h3 className="text-3xl font-black mb-6 border-b-4 border-white pb-2 inline-block">LIVE_METRICS</h3>
              <div className="space-y-4">
                {[
                  { l: "LATENCY", v: "24MS" },
                  { l: "THROUGHPUT", v: "15K/TPS" },
                  { l: "RELIABILITY", v: "99.99%" },
                  { l: "NODES", v: "412_ACTIVE" },
                ].map(m => (
                  <div key={m.l} className="flex justify-between items-center border-b border-white/20 py-1">
                    <span className="text-sm opacity-50 uppercase">{m.l}</span>
                    <span className="font-bold text-xl">{m.v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 z-10">
              <div className="bg-black border-4 border-white p-4 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
                <div className="text-xs mb-2 opacity-50">NETWORK_LOAD</div>
                <div className="h-2 bg-zinc-800 w-full overflow-hidden">
                  <div className="h-full bg-white w-3/4 animate-shimmer"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WALLET DEPOSIT CARD */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="border-4 border-white p-10 bg-white text-black shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)]">
            <div className="flex items-center gap-4 mb-8">
              <Wallet size={48} strokeWidth={2.5} />
              <h3 className="text-4xl font-black uppercase tracking-tighter">DEPOSIT_ASSETS</h3>
            </div>
            <p className="text-lg font-bold mb-6 border-2 border-black p-4 bg-zinc-100 break-all leading-none">
              {walletAddr}
            </p>
            <div className="space-y-4 mb-8">
               <div className="flex justify-between font-bold border-b-2 border-black pb-1">
                  <span>CURRENCY</span>
                  <span>SOLANA (SOL)</span>
               </div>
               <div className="flex justify-between font-bold border-b-2 border-black pb-1">
                  <span>MIN_DEPOSIT</span>
                  <span>0.01 SOL</span>
               </div>
            </div>
            <button className="w-full bg-black text-white py-5 text-2xl font-black uppercase hover:bg-zinc-800 transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] active:translate-y-1 active:shadow-none">
              VERIFY_TRANSACTION
            </button>
          </div>

          <div className="border-4 border-white p-10 flex flex-col justify-center space-y-8">
             <h3 className="text-4xl font-black uppercase italic">PRICING_BREAKDOWN</h3>
             <table className="w-full text-left">
                <thead>
                  <tr className="border-b-4 border-white text-xl">
                    <th className="pb-2">RESOURCE</th>
                    <th className="pb-2 text-right">COST_LAMPORTS</th>
                  </tr>
                </thead>
                <tbody className="text-xl">
                  <tr className="border-b border-white/20">
                    <td className="py-3">getAccountInfo</td>
                    <td className="py-3 text-right">5,000</td>
                  </tr>
                  <tr className="border-b border-white/20">
                    <td className="py-3">getBalance</td>
                    <td className="py-3 text-right">2,500</td>
                  </tr>
                  <tr className="border-b border-white/20">
                    <td className="py-3">getSignaturesForAddress</td>
                    <td className="py-3 text-right">10,000</td>
                  </tr>
                  <tr className="border-b border-white/20">
                    <td className="py-3">requestAirdrop (Devnet)</td>
                    <td className="py-3 text-right">FREE</td>
                  </tr>
                </tbody>
             </table>
          </div>
        </section>

        {/* CALCULATOR */}
        <section className="border-4 border-white p-12 bg-zinc-900 shadow-[16px_16px_0px_0px_rgba(255,255,255,1)]">
           <h3 className="text-5xl font-black mb-12 uppercase">COST_CALCULATOR_V1</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div>
                  <label className="block text-xl font-bold mb-4 uppercase tracking-widest">EST_QUERIES_MONTHLY: {queryCount.toLocaleString()}</label>
                  <input 
                    type="range" 
                    min="1000" 
                    max="1000000" 
                    step="1000"
                    value={queryCount}
                    onChange={(e) => setQueryCount(parseInt(e.target.value))}
                    className="w-full h-8 bg-black border-2 border-white appearance-none cursor-pointer accent-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="border-2 border-white p-4">
                      <div className="text-xs opacity-50 uppercase">LAMPORT_TOTAL</div>
                      <div className="text-2xl font-bold">{(queryCount * 5000).toLocaleString()}</div>
                   </div>
                   <div className="border-2 border-white p-4 bg-white text-black">
                      <div className="text-xs opacity-50 uppercase">SOL_ESTIMATE</div>
                      <div className="text-2xl font-black">{(queryCount * 5000 / 1000000000).toFixed(4)} SOL</div>
                   </div>
                </div>
              </div>
              <div className="bg-black border-4 border-white p-8 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                    <Activity size={100} />
                 </div>
                 <h4 className="text-2xl font-black mb-4 uppercase underline">SYSTEM_ADVISORY</h4>
                 <p className="text-zinc-400 text-lg leading-tight italic">
                   "At {queryCount.toLocaleString()} queries, you're currently saving approx. 82% compared to standard monthly subscription models. The network is currently operating at optimal efficiency."
                 </p>
              </div>
           </div>
        </section>

        {/* TERMINAL SECTION */}
        <section className="border-4 border-white overflow-hidden shadow-[12px_12px_0px_0px_rgba(255,255,255,1)]">
          <div className="bg-white text-black px-4 py-2 flex justify-between items-center">
            <span className="font-black flex items-center gap-2"><Terminal size={18}/> CHORUS_CLI_v1.0.4</span>
            <div className="flex gap-2">
              <div className="w-3 h-3 border-2 border-black"></div>
              <div className="w-3 h-3 bg-black"></div>
            </div>
          </div>
          <div className="p-8 bg-black">
             <pre className="text-xl font-mono text-zinc-300 leading-tight">
{`$ chorus init --key CH_8a9...x21
> CONNECTED: SOLANA_MAINNET_BETA
> BALANCE: 4.20 SOL
> STATUS: READY_TO_QUERY

$ chorus query getAccountInfo --address 4BU...Sf
{
  "status": "success",
  "execution_time": "14ms",
  "cost": "5,000 lamports",
  "data": { ... }
}`}
             </pre>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t-4 border-white p-12 mt-24 bg-zinc-950">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h4 className="text-4xl font-black mb-6">CHORUS//ENGINE</h4>
            <p className="text-zinc-500 max-w-sm mb-6">The infrastructure layer for the next generation of sovereign financial applications. Built for performance, designed for autonomy.</p>
          </div>
          <div>
            <h5 className="font-black mb-4 uppercase">NETWORK</h5>
            <ul className="space-y-2 text-zinc-400 font-bold">
              <li><a href="#" className="hover:text-white underline">RPC_STATUS</a></li>
              <li><a href="#" className="hover:text-white underline">INDEXER_API</a></li>
              <li><a href="#" className="hover:text-white underline">EXPLORER</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-black mb-4 uppercase">PROTOCOL</h5>
            <ul className="space-y-2 text-zinc-400 font-bold">
              <li><a href="#" className="hover:text-white underline">WHITEPAPER</a></li>
              <li><a href="#" className="hover:text-white underline">GOVERNANCE</a></li>
              <li><a href="#" className="hover:text-white underline">SECURITY</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/10 flex justify-between items-center text-xs opacity-30 uppercase tracking-[0.2em]">
          <span>© 2026 CHORUS_INTEL_SYSTEMS</span>
          <span>STAY_SOVEREIGN</span>
        </div>
      </footer>
    </div>
  )
}
