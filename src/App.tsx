import logo from './assets/meow-manor-logo.png'

type FaqItem = { q: string; a: string }

const faqs: FaqItem[] = [
  { q: 'WHAT TO BRING?', a: 'Food, meds, and a familiar blanket/toy. We got the bowls, litter, & beds covered.' },
  { q: 'UNVACCINATED CATS?', a: 'Safety first: core vaccines & flea control. Hit up your vet if unsure.' },
  { q: 'GET UPDATES?', a: 'Yup. Daily photo/video drops when requested.' },
  { q: 'SHY OR ANXIOUS BEHAVIOR?', a: 'Low-stress handling, quiet zones, NO forced play. Absolute peace.' },
]

function classNames(...v: Array<string | false | undefined>) {
  return v.filter(Boolean).join(' ')
}

function FloatingBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-fuchsia-600/30 blur-[120px] animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-500/20 blur-[150px] animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] rounded-full bg-emerald-500/20 blur-[130px] animate-blob animation-delay-4000"></div>
    </div>
  )
}

function GlassCard({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl transition-all duration-300 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-fuchsia-500/10 ${className}`}>
      {children}
    </div>
  )
}

function PillButton({ href, children, variant = 'primary' }: { href: string, children: React.ReactNode, variant?: 'primary' | 'outline' }) {
  return (
    <a href={href} className={classNames(
      "inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest rounded-full transition-all duration-300",
      variant === 'primary'
        ? "bg-white text-black hover:scale-105 hover:bg-fuchsia-400 hover:shadow-[0_0_20px_rgba(232,121,249,0.5)]"
        : "border border-white/20 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-md"
    )}>
      {children}
    </a>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-12 bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 via-cyan-400 to-emerald-400 animate-text-pan">
      {children}
    </h2>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 selection:bg-fuchsia-500/30 selection:text-white font-sans overflow-x-hidden">
      <FloatingBlobs />

      {/* HEADER */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
        <div className="flex items-center justify-between p-3 px-6 rounded-full bg-black/40 border border-white/10 backdrop-blur-xl shadow-2xl">
          <a href="#top" className="flex items-center gap-3 group">
            <img src={logo} alt="The Meow Manor logo" className="h-10 w-10 rounded-full object-cover transition-transform group-hover:rotate-12 group-hover:scale-110" />
            <div className="hidden sm:block font-bold tracking-tight text-white uppercase text-sm">Meow Manor</div>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest uppercase text-slate-400">
            <a className="hover:text-white transition-colors" href="#benefits">Vibe Check</a>
            <a className="hover:text-white transition-colors" href="#pricing">Pricing</a>
            <a className="hover:text-white transition-colors" href="#faq">FAQ</a>
          </nav>
          <a href="#contact" className="px-5 py-2.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-cyan-500 text-white text-xs font-bold uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_20px_rgba(232,121,249,0.4)] transition-all">
            Book Stay
          </a>
        </div>
      </header>

      <main id="top" className="pt-40 pb-20 px-6">
        {/* HERO */}
        <section className="mx-auto max-w-7xl flex flex-col items-center text-center mt-10 md:mt-20 leading-[1.1]">
          <div className="inline-flex items-center rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-fuchsia-300 backdrop-blur-md mb-8">
            ✨ Premium Cage-Free Boarding
          </div>

          <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            NEXT-GEN <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 via-cyan-400 to-emerald-400 animate-text-pan">CAT VIBES.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg md:text-xl text-slate-400 font-medium leading-relaxed">
            A cozy, modern 2BHK stay for your cats. No cages. No stress. Just absolute chill mode and premium care.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <PillButton href="#pricing" variant="primary">Pricing & Plans</PillButton>
            <PillButton href="#benefits" variant="outline">Explore The Manor</PillButton>
          </div>
        </section>

        {/* BENEFITS */}
        <section id="benefits" className="mx-auto max-w-7xl mt-40">
          <SectionHeading>VIBE CHECK</SectionHeading>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: '🌙', t: 'CALM AF', d: 'Quiet zones, soft beds, absolute chill.' },
              { icon: '✨', t: 'SPOTLESS', d: 'Daily cleaning & pristine litter setups.' },
              { icon: '🥩', t: 'PREMIUM FUEL', d: 'Custom feeding per your cat\'s habits.' },
              { icon: '💊', t: 'MED SUPPORT', d: 'We administer meds right on schedule.' },
              { icon: '🎮', t: 'PLAY & CHILL', d: 'Scratchers, toys, zero forced interactions.' },
              { icon: '📸', t: 'STAY CONNECTED', d: 'High-res drops of your cats lounging.' },
            ].map(x => (
              <GlassCard key={x.t} className="p-8">
                <div className="text-4xl mb-4">{x.icon}</div>
                <div className="text-xl font-bold text-white mb-2 tracking-tight">{x.t}</div>
                <div className="text-sm text-slate-400">{x.d}</div>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="mt-6 p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1">
                <div className="inline-flex rounded-full bg-cyan-500/20 text-cyan-400 px-3 py-1 text-xs font-bold uppercase tracking-widest mb-4">The Residents</div>
                <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tighter mb-4">MEET LOKI & VEERA</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  These absolute legends set the tone. Loki brings the wild energy, while Veera is the calm explorer. They ensure no guest is ever lonely. It's a whole vibe.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="h-40 w-32 md:h-64 md:w-48 bg-gradient-to-tr from-fuchsia-500 to-purple-500 rounded-full rotate-[-10deg] shadow-[0_0_30px_rgba(217,70,239,0.3)] relative overflow-hidden flex items-center justify-center text-5xl">😺</div>
                <div className="h-40 w-32 md:h-64 md:w-48 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-full rotate-[10deg] shadow-[0_0_30px_rgba(6,182,212,0.3)] relative overflow-hidden flex items-center justify-center text-5xl mt-12">😸</div>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* PRICING */}
        <section id="pricing" className="mx-auto max-w-7xl mt-40">
          <SectionHeading>DROP RATES</SectionHeading>

          <div className="grid gap-6 md:grid-cols-3">
            <GlassCard className="p-10 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-widest text-fuchsia-400 mb-2">Base Tier</div>
              <div className="text-3xl font-bold text-white tracking-tighter mb-1">NON-AC ROOM</div>
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 mt-4 mb-8">₹399<span className="text-xl font-medium text-slate-500">/nt</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-300 text-sm"><span className="text-fuchsia-500">❖</span> Cage-free layout</li>
                <li className="flex items-center gap-3 text-slate-300 text-sm"><span className="text-fuchsia-500">❖</span> Standard room vibes</li>
              </ul>
            </GlassCard>

            <GlassCard className="p-10 flex flex-col relative overflow-hidden ring-1 ring-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.15)]">
              <div className="absolute top-0 right-0 bg-cyan-500 text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-bl-xl">Popular</div>
              <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">Pro Tier</div>
              <div className="text-3xl font-bold text-white tracking-tighter mb-1">AC ROOM SETUP</div>
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 mt-4 mb-8">+₹50<span className="text-xl font-medium text-slate-500">/nt</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-300 text-sm"><span className="text-cyan-400">❖</span> Ultimate chill mode</li>
                <li className="flex items-center gap-3 text-slate-300 text-sm"><span className="text-cyan-400">❖</span> Add to any plan</li>
              </ul>
            </GlassCard>

            <GlassCard className="p-10 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Quick Drop</div>
              <div className="text-3xl font-bold text-white tracking-tighter mb-1">DAY CARE</div>
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 mt-4 mb-8">₹299<span className="text-xl font-medium text-slate-500">/day</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-300 text-sm"><span className="text-emerald-500">❖</span> Up to 10 hrs</li>
                <li className="flex items-center gap-3 text-slate-300 text-sm"><span className="text-emerald-500">❖</span> Play & supervision</li>
              </ul>
            </GlassCard>
          </div>

          <div className="mt-6">
            <GlassCard className="p-10">
              <h3 className="text-2xl font-bold text-white tracking-tighter mb-6">MEAL PLANS 🥣</h3>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="bg-white/5 rounded-3xl p-6 border border-white/5">
                  <div className="font-bold text-white mb-2">Essential (₹119/d)</div>
                  <div className="text-sm text-slate-400">Homemade/Felix wet + Grain Zero dry. Grain Zero treats.</div>
                </div>
                <div className="bg-white/5 rounded-3xl p-6 border border-white/5">
                  <div className="font-bold text-white mb-2">Mid Tier (₹189/d)</div>
                  <div className="text-sm text-slate-400">Sheba/Smlyo wet + Sheba dry. Temptations treats.</div>
                </div>
                <div className="bg-white/5 rounded-3xl p-6 border border-cyan-500/20">
                  <div className="font-bold text-cyan-300 mb-2">Premium (₹219/d)</div>
                  <div className="text-sm text-slate-400">Royal Canin wet + N&D Prime dry. Churu treats.</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-7xl mt-40">
          <SectionHeading>THE LORE (FAQ)</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2">
            {faqs.map(x => (
              <GlassCard key={x.q} className="p-8">
                <h4 className="text-sm font-bold uppercase tracking-widest text-fuchsia-400 mb-3">{x.q}</h4>
                <p className="text-slate-300 leading-relaxed font-medium">{x.a}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-7xl mt-40">
          <GlassCard className="p-10 md:p-16 border-fuchsia-500/20">
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h2 className="text-5xl font-black tracking-tighter text-white mb-4">BOOK THE STAY</h2>
                <p className="text-slate-400 mb-8 max-w-md">Lock in dates before we max out. Drop the deets and we'll hit you up instantly.</p>
                <div className="space-y-6">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Email</div>
                    <div className="text-xl text-white font-medium">themeowmanor.tmm26@gmail.com</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Hit us up</div>
                    <div className="text-xl text-white font-medium">+91 7795377272</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">HQ</div>
                    <div className="text-sm text-white font-medium leading-relaxed max-w-xs">Flat 309, Sai Indraprastha Apt, Rachenahalli Main Rd, Bengaluru</div>
                  </div>
                </div>
              </div>

              <div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const d = new FormData(e.currentTarget as HTMLFormElement)
                    const sub = encodeURIComponent('Booking Vibes — Meow Manor')
                    const b = encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nDates: ${d.get('dates')}\nNotes: ${d.get('notes')}`)
                    window.location.href = `mailto:themeowmanor.tmm26@gmail.com?subject=${sub}&body=${b}`
                  }}
                  className="space-y-4"
                >
                  <label className="block">
                    <span className="sr-only">Name</span>
                    <input name="name" required placeholder="HUMAN NAME" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all font-bold tracking-wide" />
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="sr-only">Phone</span>
                      <input name="phone" placeholder="PHONE / WHATSAPP" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all font-bold tracking-wide" />
                    </label>
                    <label className="block">
                      <span className="sr-only">Dates</span>
                      <input name="dates" required placeholder="DATES (EG: 4/20 - 4/24)" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all font-bold tracking-wide" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="sr-only">Notes</span>
                    <textarea name="notes" rows={3} placeholder="DROP THE DEETS (DIET, MEDS, VIBES)" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all font-bold tracking-wide resize-none" />
                  </label>
                  <button type="submit" className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-cyan-500 text-white font-black tracking-widest uppercase hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(232,121,249,0.3)] transition-all">
                    SEND IT
                  </button>
                </form>
              </div>
            </div>
          </GlassCard>
        </section>

      </main>

      <footer className="border-t border-white/5 mt-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-8 w-8 rounded-full grayscale opacity-50" />
            <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">Meow Manor</div>
          </div>
          <div className="text-xs font-bold tracking-widest text-slate-600">
            © {new Date().getFullYear()} ALL RIGHTS RESERVED. NO CAP.
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/917795377272"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-4 text-sm font-bold tracking-widest text-white shadow-2xl hover:bg-white/20 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all"
      >
        <span className="text-emerald-400">●</span> WHATSAPP
      </a>
    </div>
  )
}

export default App
