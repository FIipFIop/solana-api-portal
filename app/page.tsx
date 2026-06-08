import { ArrowRight, Code, Shield, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto flex flex-col justify-center">
      <header className="mb-24 flex justify-between items-center border-b border-white pb-4">
        <h1 className="text-4xl font-black tracking-tighter">CHORUS</h1>
        <nav className="flex gap-8 text-sm uppercase tracking-widest">
          <a href="#docs" className="hover:underline">Docs</a>
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="/dashboard" className="border border-white px-4 py-1 hover:bg-white hover:text-black transition-colors">Console</a>
        </nav>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
        <div>
          <h2 className="text-7xl font-black leading-none mb-8 tracking-tighter uppercase">
            Pay-Per-Query <br/>
            <span className="bg-white text-black px-2">Solana API</span>
          </h2>
          <p className="text-xl mb-12 text-zinc-400 leading-relaxed max-w-lg">
            High-performance RPC & Indexer access. No monthly fees. No lock-in. Pay only for the data you consume via instant Solana transactions.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-black px-8 py-4 font-bold flex items-center gap-2 hover:bg-zinc-200 uppercase tracking-wider">
              Get Started <ArrowRight size={20} />
            </button>
            <button className="border border-white px-8 py-4 font-bold hover:bg-white hover:text-black transition-colors uppercase tracking-wider">
              Read Docs
            </button>
          </div>
        </div>

        <div className="border border-white p-6 bg-black shadow-[12px_12px_0px_0px_rgba(255,255,255,1)]">
          <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-2">
            <span className="text-xs text-zinc-500 uppercase">Interactive Terminal</span>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
              <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
            </div>
          </div>
          <pre className="text-sm font-mono leading-relaxed overflow-x-auto">
            <code className="text-zinc-300">
{`// Initialize Chorus Client
const chorus = new Chorus('CH_...8A9');

// Query Solana Network
const balance = await chorus.rpc.getBalance(
  'SOL_ADDRESS'
);

// Payment handled per-request
console.log(\`Account Balance: \${balance} SOL\`);`}
            </code>
          </pre>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Zap size={24} />}
          title="Instant Execution"
          desc="Low-latency globally distributed RPC nodes with priority fee management."
        />
        <FeatureCard 
          icon={<Shield size={24} />}
          title="Secure Billing"
          desc="Transparent on-chain billing. Deposit SOL or Pay-As-You-Go."
        />
        <FeatureCard 
          icon={<Code size={24} />}
          title="Indexer API"
          desc="Complex queries for tokens, NFTs, and DeFi protocols out of the box."
        />
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="border border-white p-8 hover:bg-zinc-900 transition-colors cursor-default group">
      <div className="mb-4 text-white group-hover:scale-110 transition-transform inline-block">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4 uppercase">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}