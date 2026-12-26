import { useEffect, useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Leaf, Menu, MessageCircle, Recycle, Ruler, ShieldCheck, ShoppingCart, Thermometer, UtensilsCrossed, WashingMachine, X } from 'lucide-react'

const WA = '919059878774'
const wa = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`
const orderWa = (p: string) => wa(`Hi Morphera Home, I want to order the ${p}. Please share payment details. I will confirm the order on WhatsApp after payment.`)
const amazonWa = wa('Hi Morphera Home, please share your Amazon buying link for the silicone air fryer liner.')

type Product = { slug: string; name: string; size: string; fit: string; base?: string; img: string; gallery: string[]; blurb: string }
const products: Product[] = [
  { slug: 'round-liner', name: 'Round Liner', size: 'Ø 220 mm', fit: 'Fits 5L+ air fryers', img: '/img/round-single.webp', gallery: ['/img/round-single.webp', '/img/round-side.webp', '/img/round-pair.webp', '/img/round-details.webp', '/img/hero-round-food.webp'], blurb: 'Matte-black round liner with side handles and a raised base, 60 mm deep.' },
  { slug: 'square-liner', name: 'Square Liner', size: '22 × 23 cm', fit: 'Fits 5.5L+ air fryers', base: '19 × 19 cm base', img: '/img/square-size-clean.webp', gallery: ['/img/square-size-clean.webp', '/img/square-single.webp', '/img/square-pair.webp', '/img/square-food-clean.webp', '/img/square-size.webp'], blurb: 'Matte-black square liner with side handles and a raised base, 60 mm deep.' },
]
const features = [
  { icon: ShieldCheck, label: '100% food-grade silicone' },
  { icon: Thermometer, label: 'Heat resistant up to 220°C' },
  { icon: Leaf, label: 'BPA free' },
  { icon: Recycle, label: 'Reusable & eco-friendly' },
  { icon: WashingMachine, label: 'Dishwasher safe' },
  { icon: UtensilsCrossed, label: 'Protects your air fryer basket' },
]

function Logo() {
  return <a href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Morphera Home">
    <img src="/img/logo-mark-gold.png" alt="" className="h-10 w-auto sm:h-11 object-contain" />
    <span className="leading-none">
      <span className="block font-serif text-[21px] sm:text-2xl font-semibold tracking-wide text-gold">Morphera Home</span>
      <span className="mt-1 block text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-[0.28em] text-gold">Premium home &amp; kitchen essentials</span>
    </span>
  </a>
}
const nav = [['Home', '/'], ['Products', '/products'], ['How to use', '/how-to-use'], ['About', '/about'], ['Contact', '/contact']]
function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  return <><div className="bg-goldbg px-4 py-2 text-center text-[13px] font-bold uppercase tracking-[0.18em] text-black">Launching now · Order on WhatsApp after payment · Also on Amazon</div><header className="sticky top-0 z-50 border-b border-gold/30 bg-cream/95 backdrop-blur">
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
      <Logo />
      <nav className="hidden items-center gap-7 lg:flex">{nav.map(([l, h]) => <a key={h} href={h} className={`text-sm font-semibold uppercase tracking-[0.14em] text-gold hover:underline underline-offset-8 ${path === h ? 'underline' : ''}`}>{l}</a>)}</nav>
      <div className="flex items-center gap-2">
        <a href={orderWa('silicone air fryer liner')} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center gap-2 rounded-full bg-goldbg px-5 text-sm font-bold text-black shadow sm:inline-flex"><MessageCircle size={17} /> Order on WhatsApp</a>
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold lg:hidden">{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav className="border-t border-gold/25 bg-cream px-5 py-4 lg:hidden">{nav.map(([l, h]) => <a key={h} href={h} className="block py-3 font-serif text-2xl text-gold">{l}</a>)}
      <a href={orderWa('silicone air fryer liner')} className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-goldbg font-bold text-black"><MessageCircle size={18} /> Order on WhatsApp</a></nav>}
  </header></>
}
function OrderButtons({ product }: { product: string }) {
  return <div className="flex flex-wrap gap-3">
    <a href={orderWa(product)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-full bg-goldbg px-5 sm:px-6 font-bold text-black shadow hover:-translate-y-0.5 transition"><MessageCircle size={18} /> WhatsApp order</a>
    <a href={amazonWa} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-gold px-5 sm:px-6 font-bold text-gold hover:bg-goldbg hover:text-black transition"><ShoppingCart size={18} /> Amazon order</a>
  </div>
}
function ProductCard({ p }: { p: Product }) {
  return <article className="group overflow-hidden rounded-[28px] border border-gold/35 bg-milk shadow-[0_18px_50px_rgba(138,101,8,0.12)]">
    <a href={`/products/${p.slug}`} className="block bg-white p-5 sm:p-8" aria-label={`View ${p.name} photos`}>
      <img src={p.img} alt={`${p.name} on white background`} className="mx-auto aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
    </a>
    <div className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-goldbg px-4 py-1.5 font-serif text-lg font-semibold text-black">{p.name}</span><span className="text-sm font-semibold uppercase tracking-widest text-gold">{p.fit}</span></div>
      <p className="mt-4 font-serif text-4xl text-gold">{p.size}</p>
      <p className="mt-2 text-lg text-gold">{p.blurb}{p.base ? ` ${p.base}.` : ''}</p>
      <a href={`/products/${p.slug}`} className="mt-5 inline-flex items-center gap-2 font-bold text-gold underline underline-offset-4">See all photos <ArrowRight size={17} /></a>
      <div className="mt-6"><OrderButtons product={p.name.toLowerCase()} /></div>
    </div>
  </article>
}
function Home() {
  const faqs = [
    ['Which shape should I buy?', 'Match your basket shape. Round basket: Round Liner Ø 220 mm, fits 5L+ air fryers. Square basket: Square Liner 22 × 23 cm, fits 5.5L+ air fryers. Both are 60 mm deep.'],
    ['What should I measure before ordering?', 'Measure the inside width and depth of your air fryer basket. The liner should sit flat with a little space around it for hot air. Do not order by litre size alone.'],
    ['Is it safe at high temperature?', 'The liner is premium platinum-cure, 100% food-grade silicone, BPA free and heat resistant up to 220°C.'],
    ['How do I clean it?', 'Lift the liner out by the side handles, wash it or put it in the dishwasher, dry it fully, then fold it down for drawer storage.'],
    ['How do I order?', 'Order on WhatsApp after payment, or buy on Amazon. There is no call option — send your air fryer model and basket size on WhatsApp and we will confirm round or square.'],
  ]
  return <>
    {/* HERO — reference poster */}
    <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:pt-12">
      <div className="text-center">
        <p className="mx-auto w-fit rounded-full border border-gold/60 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.32em] text-gold">· Launching now ·</p>
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.38em] text-black sm:text-base">Premium platinum-cure</p>
        <h1 className="mt-1 font-serif text-[16.5vw] leading-[0.92] font-bold tracking-tight text-goldbright sm:text-8xl lg:text-[9rem]">SILICONE</h1>
        <p className="font-serif text-[9.5vw] leading-none font-bold tracking-[0.04em] text-black sm:text-6xl lg:text-7xl">AIR FRYER LINER</p>
        <div className="mx-auto mt-4 flex max-w-xl items-center gap-3"><span className="h-px flex-1 bg-gold/60" /><Leaf className="text-gold" size={18} /><span className="h-px flex-1 bg-gold/60" /></div>
        <p className="mt-3 font-serif text-xl italic text-gold sm:text-2xl">Elevate your cooking. Simplify your cleanup.</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {products.map(p => <a key={p.slug} href={`/products/${p.slug}`} className="group overflow-hidden rounded-[28px] border border-gold/35 bg-white shadow-[0_18px_50px_rgba(138,101,8,0.12)]">
          <div className="relative px-5 pt-5">
            <p className="flex items-center gap-2 text-sm font-bold text-black"><span className="h-px flex-1 border-t border-dashed border-gold/70" />{p.slug === 'round-liner' ? 'Ø 220 mm' : '22 × 23 cm'}<span className="h-px flex-1 border-t border-dashed border-gold/70" /></p>
            <img src={p.slug === 'round-liner' ? '/img/round-hero.webp' : '/img/square-size-clean.webp'} alt={`${p.name} silicone air fryer liner`} className="mx-auto aspect-[16/10] w-full object-contain transition duration-500 group-hover:scale-[1.04]" />
            <span className="absolute bottom-3 left-5 rounded-full bg-goldbg px-3 py-1 text-xs font-bold text-black">60 mm deep</span>
          </div>
          <div className="pb-6 text-center">
            <span className="inline-block rounded-full bg-goldbg px-6 py-2 font-serif text-xl font-bold text-black">{p.name}</span>
            <p className="mt-2 font-serif text-lg text-black">{p.fit}</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold">Tap to see all photos →</p>
          </div>
        </a>)}
      </div>

      <div className="mt-7 flex justify-center"><OrderButtons product="silicone air fryer liner" /></div>
      <p className="mt-3 text-center text-sm font-medium text-gold">WhatsApp order after payment · Amazon order · No call option</p>
    </section>

    {/* FEATURES — poster icon strip */}
    <section className="border-y border-gold/30 bg-milk"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:grid-cols-6">
      {features.map(f => <div key={f.label} className="text-center lg:border-l lg:border-gold/25 lg:first:border-0"><f.icon className="mx-auto text-gold" size={38} strokeWidth={1.4} /><p className="mx-auto mt-3 max-w-[150px] font-semibold leading-snug text-gold">{f.label}</p></div>)}
    </div></section>

    {/* CHOOSE SHAPE */}
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="text-center text-xs font-bold uppercase tracking-[0.32em] text-gold">Choose your shape</p>
      <h2 className="mt-3 text-center font-serif text-4xl text-gold sm:text-5xl">Round basket or square basket?</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-gold">Your basket shape decides. Check the size, tap the product for every photo, then order.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">{products.map(p => <ProductCard key={p.slug} p={p} />)}</div>
    </section>

    {/* LIFESTYLE */}
    <section className="border-y border-gold/30 bg-milk"><div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-3">
        <img src="/img/hero-round-food.webp" alt="Chicken wings cooking in round liner" className="aspect-[4/3] w-full rounded-[24px] object-cover" loading="lazy" />
        <img src="/img/square-food-clean.webp" alt="Chicken cooking in square liner" className="mt-8 aspect-[4/3] w-full rounded-[24px] object-cover" loading="lazy" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-gold">Why a liner</p>
        <h2 className="mt-3 font-serif text-4xl leading-tight text-gold sm:text-5xl">The mess stays in the liner.<br /><span className="italic">Not on your basket.</span></h2>
        <ul className="mt-6 space-y-4">
          {[['Cook in it', 'Marinades, crumbs and drips collect in the liner instead of baking onto the basket.'], ['Lift it out', 'Side handles lift the whole batch out in one move. Keep hands protected — liner and food will be hot.'], ['Wash & fold', 'Dishwasher safe, easy to clean, folds down for drawer storage.']].map(([t, d]) =>
            <li key={t} className="flex gap-3"><span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-goldbg text-black"><Check size={16} /></span><p className="text-lg text-gold"><strong>{t}.</strong> {d}</p></li>)}
        </ul>
        <div className="mt-8"><OrderButtons product="silicone air fryer liner" /></div>
      </div>
    </div></section>

    {/* COMPARISON */}
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h2 className="text-center font-serif text-4xl text-gold sm:text-5xl">Round vs square, side by side</h2>
      <div className="mt-8 overflow-x-auto rounded-[28px] border border-gold/35 bg-milk p-5 sm:p-8">
        <table className="w-full min-w-[540px] text-left text-gold">
          <thead><tr><th className="py-3 pr-4" /><th className="py-3 pr-4"><span className="rounded-full bg-goldbg px-4 py-1.5 font-serif text-lg font-bold text-black">Round Liner</span></th><th className="py-3"><span className="rounded-full bg-goldbg px-4 py-1.5 font-serif text-lg font-bold text-black">Square Liner</span></th></tr></thead>
          <tbody>{[['Size', 'Ø 220 mm', '22 × 23 cm top'], ['Base', '—', '19 × 19 cm'], ['Depth', '60 mm', '60 mm'], ['Fits', '5L+ air fryers', '5.5L+ air fryers'], ['Material', 'Premium platinum-cure silicone', 'Premium platinum-cure silicone'], ['Heat resistance', 'Up to 220°C', 'Up to 220°C'], ['Care', 'Dishwasher safe · BPA free', 'Dishwasher safe · BPA free']].map(r =>
            <tr key={r[0]} className="border-t border-gold/25"><th className="py-3.5 pr-4 font-semibold uppercase tracking-wider">{r[0]}</th><td className="py-3.5 pr-4 text-lg">{r[1]}</td><td className="py-3.5 text-lg">{r[2]}</td></tr>)}
          </tbody></table>
      </div>
      <div className="mt-6 rounded-[28px] bg-goldbg px-6 py-7 text-center text-black shadow">
        <p className="font-serif text-2xl font-bold">⚠ Important note</p>
        <p className="mx-auto mt-2 max-w-2xl text-lg">Before purchasing, please check the dimensions of your air fryer basket to ensure a proper fit.</p>
        <a href="/how-to-use" className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-black px-6 py-3 font-bold text-black"><Ruler size={18} /> Open size guide</a>
      </div>
    </section>

    {/* HOW TO USE */}
    <section className="border-y border-gold/30 bg-milk"><div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h2 className="text-center font-serif text-4xl text-gold sm:text-5xl">Measure. Place. Cook. Wash.</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[['Measure inside', 'Width and depth inside the basket — not the outside, not litre size alone.'], ['Place it flat', 'Set the liner flat with a little space around it so hot air can move.'], ['Cook, then lift', 'Lift the batch out by the side handles. Protect your hands — it will be hot.'], ['Wash and fold', 'Dishwasher or hand wash, dry fully, fold down for storage.']].map(([t, d], i) =>
          <div key={t} className="rounded-[24px] border border-gold/35 bg-cream p-6"><p className="font-serif text-5xl text-goldbright">0{i + 1}</p><h3 className="mt-2 font-serif text-2xl text-gold">{t}</h3><p className="mt-2 text-lg text-gold">{d}</p></div>)}
      </div>
    </div></section>

    {/* FAQ */}
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h2 className="text-center font-serif text-4xl text-gold sm:text-5xl">Questions, answered</h2>
      <div className="mt-8 divide-y divide-gold/25 border-y border-gold/25">
        {faqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="cursor-pointer list-none font-serif text-2xl text-gold">{q}<span className="float-right text-goldbright group-open:rotate-45 transition">+</span></summary><p className="mt-2 text-lg leading-relaxed text-gold">{a}</p></details>)}
      </div>
      <div className="mt-12 rounded-[28px] bg-goldbg px-6 py-10 text-center text-black shadow">
        <p className="font-serif text-3xl font-bold sm:text-4xl">Ready to cook cleaner?</p>
        <p className="mx-auto mt-2 max-w-xl text-lg">Send your air fryer model and basket size on WhatsApp, complete payment, and confirm your order in chat — or buy on Amazon.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={orderWa('silicone air fryer liner')} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-black px-6 font-bold text-black"><MessageCircle size={18} /> WhatsApp order</a>
          <a href={amazonWa} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-black px-6 font-bold text-black"><ShoppingCart size={18} /> Amazon order</a>
        </div>
      </div>
    </section>
  </>
}

function Gallery({ p }: { p: Product }) {
  const [i, setI] = useState(0)
  return <div>
    <div className="relative rounded-[28px] border border-gold/35 bg-white p-5 sm:p-8">
      <img src={p.gallery[i]} alt={`${p.name} photo ${i + 1}`} className="mx-auto aspect-[4/3] w-full object-contain" />
      <button aria-label="Previous photo" onClick={() => setI((i - 1 + p.gallery.length) % p.gallery.length)} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-goldbg text-black shadow"><ChevronLeft /></button>
      <button aria-label="Next photo" onClick={() => setI((i + 1) % p.gallery.length)} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-goldbg text-black shadow"><ChevronRight /></button>
    </div>
    <div className="mt-3 flex gap-3 overflow-x-auto pb-1">{p.gallery.map((g, j) =>
      <button key={g} onClick={() => setI(j)} aria-label={`Photo ${j + 1}`} className={`shrink-0 rounded-2xl border-2 bg-white p-1.5 ${j === i ? 'border-gold' : 'border-gold/25'}`}><img src={g} alt="" className="h-16 w-20 object-contain" loading="lazy" /></button>)}</div>
  </div>
}
function ProductPage({ p }: { p: Product }) {
  const other = products.find(x => x.slug !== p.slug)!
  const specs: [string, string][] = [['Shape', p.name.replace(' Liner', '')], ['Size', p.size + (p.base ? ` top · ${p.base}` : '')], ['Depth', '60 mm'], ['Fit', p.fit], ['Heat resistance', 'Up to 220°C'], ['Colour', 'Matte black'], ['Material', 'Premium platinum-cure silicone'], ['Care', 'Dishwasher safe · BPA free']]
  return <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
    <p className="text-sm font-semibold uppercase tracking-widest text-gold"><a href="/products" className="underline underline-offset-4">Products</a> / {p.name}</p>
    <div className="mt-6 grid items-start gap-10 lg:grid-cols-2">
      <Gallery p={p} />
      <div>
        <span className="rounded-full bg-goldbg px-4 py-1.5 font-serif text-lg font-semibold text-black">{p.name}</span>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-gold sm:text-6xl">{p.size}<span className="block text-3xl sm:text-4xl">{p.fit}</span></h1>
        <p className="mt-4 text-xl leading-relaxed text-gold">{p.blurb} 100% food-grade, BPA free, reusable, and made to protect your air fryer basket.</p>
        <div className="mt-7"><OrderButtons product={p.name.toLowerCase()} /></div>
        <p className="mt-4 text-gold">WhatsApp ordering: message us, complete payment, then confirm your order on WhatsApp. No call option — everything stays in chat.</p>
        <dl className="mt-8 divide-y divide-gold/25 border-y border-gold/25">{specs.map(([k, v]) =>
          <div key={k} className="flex justify-between gap-6 py-3.5"><dt className="font-semibold uppercase tracking-wider text-gold">{k}</dt><dd className="text-right font-medium text-gold">{v}</dd></div>)}</dl>
        <div className="mt-6 rounded-3xl bg-goldbg p-5 text-black"><p className="font-bold">Check dimensions before purchasing.</p><p>Measure the inside of your basket. The liner should sit flat with a little space around it for hot air.</p></div>
      </div>
    </div>
    <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-gold/35 bg-milk p-6 sm:p-8">
      <div><p className="text-sm font-bold uppercase tracking-widest text-gold">Other shape</p><p className="mt-1 font-serif text-3xl text-gold">{other.name} · {other.size} · {other.fit}</p></div>
      <a href={`/products/${other.slug}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-goldbg px-6 font-bold text-black">View {other.name} <ArrowRight size={17} /></a>
    </div>
  </section>
}
function PageHead({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return <div className="mx-auto max-w-4xl px-4 pt-12 text-center sm:px-6"><p className="text-xs font-bold uppercase tracking-[0.32em] text-gold">{kicker}</p><h1 className="mt-3 font-serif text-5xl leading-tight text-gold sm:text-6xl">{title}</h1><p className="mx-auto mt-4 max-w-2xl text-xl text-gold">{sub}</p></div>
}
function ProductsPage() {
  return <><PageHead kicker="Products" title="Silicone air fryer liners" sub="Premium platinum-cure silicone in matte black. Two shapes — your basket shape decides." />
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2">{products.map(p => <ProductCard key={p.slug} p={p} />)}</section>
    <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6"><div className="overflow-x-auto rounded-[28px] border border-gold/35 bg-milk p-6 sm:p-8">
      <h2 className="font-serif text-3xl text-gold">Side by side</h2>
      <table className="mt-5 w-full min-w-[520px] text-left text-gold"><tbody>
        {[['Size', 'Ø 220 mm', '22 × 23 cm top · 19 × 19 cm base'], ['Depth', '60 mm', '60 mm'], ['Fit', '5L+ air fryers', '5.5L+ air fryers'], ['Heat resistance', 'Up to 220°C', 'Up to 220°C'], ['Care', 'Dishwasher safe', 'Dishwasher safe']].map(r =>
          <tr key={r[0]} className="border-t border-gold/25"><th className="py-3 pr-4 font-semibold uppercase tracking-wider">{r[0]}</th><td className="py-3 pr-4">{r[1]}</td><td className="py-3">{r[2]}</td></tr>)}
      </tbody></table></div></section></>
}
function HowToUse() {
  const steps = [['Measure inside', 'Width and depth inside the basket. Round: compare with Ø 220 mm. Square: compare with 22 × 23 cm top and 19 × 19 cm base.'], ['Place it flat', 'Set the liner flat in the basket with a little space around it so hot air can move.'], ['Cook, then lift', 'Use the side handles to lift the batch out. Keep hands protected — the liner and food will be hot.'], ['Wash and fold', 'Wash after use or put it in the dishwasher, dry fully, and fold down for storage.']]
  const faqs = [['What should I measure?', 'The inside width and depth of the basket — not the outside.'], ['My basket is exactly the liner size?', 'Leave a little room for hot air. If it is a tight fit, send your measurements on WhatsApp before ordering.'], ['How do I order?', 'Order on WhatsApp after payment, or buy on Amazon. There is no call option — everything is handled in chat.']]
  return <><PageHead kicker="Size guide & care" title="Fit it right, clean it fast." sub="Most liner problems are size problems. Measure the inside of your basket first, then match the shape." />
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(([t, d], i) => <div key={t} className="rounded-[24px] border border-gold/35 bg-milk p-6"><p className="font-serif text-5xl text-goldbright">{i + 1}</p><h2 className="mt-2 font-serif text-2xl text-gold">{t}</h2><p className="mt-2 text-lg text-gold">{d}</p></div>)}
    </div>
      <div className="mt-12 divide-y divide-gold/25 border-y border-gold/25">{faqs.map(([q, a]) => <div key={q} className="py-6"><h3 className="font-serif text-2xl text-gold">{q}</h3><p className="mt-1 text-lg text-gold">{a}</p></div>)}</div>
      <div className="mt-10 flex justify-center"><OrderButtons product="silicone air fryer liner" /></div></section></>
}
function About() {
  return <><PageHead kicker="About" title="Kitchen essentials, used daily." sub="Morphera Home provides premium home & kitchen essentials from New Hafeezpet, Miyapur, Hyderabad." />
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="rounded-[28px] border border-gold/35 bg-white p-8"><img src="/img/round-pair.webp" alt="Morphera Home round liners" className="w-full object-contain" loading="lazy" /></div>
        <div><p className="text-xl leading-relaxed text-gold">The current range centres on matte-black silicone air fryer liners for cleaner cooking and quicker cleanup. Round and square shapes cover the two basket types most home air fryers use, with clear size guidance first — so the liner you order is the liner that fits.</p>
          <ul className="mt-6 space-y-3">{['Round Ø 220 mm · fits 5L+', 'Square 22 × 23 cm · fits 5.5L+', 'Heat resistant up to 220°C · BPA free', 'Order on WhatsApp after payment, or on Amazon'].map(x =>
            <li key={x} className="flex gap-3 text-lg text-gold"><Check className="mt-1 shrink-0" size={20} />{x}</li>)}</ul>
          <a href="/products" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-goldbg px-6 font-bold text-black">See products <ArrowRight size={17} /></a></div>
      </div></section></>
}
function Contact() {
  const [name, setName] = useState(''); const [product, setProduct] = useState('Round liner — Ø 220 mm'); const [size, setSize] = useState(''); const [msg, setMsg] = useState('')
  const send = () => { const text = `Hi Morphera Home, I am ${name || '—'}. Product: ${product}. Air fryer / basket size: ${size || '—'}. ${msg}`; window.open(wa(text), '_blank') }
  const input = 'mt-2 w-full rounded-2xl border border-gold/40 bg-milk px-4 py-3 text-lg text-gold outline-none focus:border-gold'
  return <><PageHead kicker="Contact" title="Order on WhatsApp or Amazon." sub="No call option — send your air fryer model and basket size on WhatsApp and we will point you to round or square." />
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
      <div className="space-y-5 text-lg text-gold">
        <p><span className="font-bold uppercase tracking-wider">WhatsApp</span><br /><a className="underline underline-offset-4" href={orderWa('silicone air fryer liner')} target="_blank" rel="noreferrer">+91 90598 78774 — order after payment</a></p>
        <p><span className="font-bold uppercase tracking-wider">Amazon</span><br /><a className="underline underline-offset-4" href={amazonWa} target="_blank" rel="noreferrer">Ask for the Amazon buying link</a></p>
        <p><span className="font-bold uppercase tracking-wider">Email</span><br /><a className="underline underline-offset-4" href="mailto:support.morpherahome@gmail.com">support.morpherahome@gmail.com</a></p>
        <p><span className="font-bold uppercase tracking-wider">Address</span><br />New Hafeezpet, Miyapur, Hyderabad</p>
        <p><span className="font-bold uppercase tracking-wider">Instagram</span><br /><a className="underline underline-offset-4" href="https://instagram.com/morphera.home" target="_blank" rel="noreferrer">@morphera.home</a></p>
        <p><span className="font-bold uppercase tracking-wider">Hours</span><br />Monday–Saturday: 24 hours · Sunday: closed</p>
      </div>
      <div className="rounded-[28px] border border-gold/35 bg-milk p-6 sm:p-8">
        <h2 className="font-serif text-3xl text-gold">Quick enquiry</h2>
        <label className="mt-5 block font-semibold text-gold">Your name<input className={input} value={name} onChange={e => setName(e.target.value)} /></label>
        <label className="mt-4 block font-semibold text-gold">Product<select className={input} value={product} onChange={e => setProduct(e.target.value)}>{['Round liner — Ø 220 mm', 'Square liner — 22 × 23 cm', 'Not sure, need help choosing', 'Bulk / other enquiry'].map(o => <option key={o}>{o}</option>)}</select></label>
        <label className="mt-4 block font-semibold text-gold">Air fryer size or basket measurement<input className={input} value={size} onChange={e => setSize(e.target.value)} placeholder="e.g. 5.5L, basket 23 × 23 cm" /></label>
        <label className="mt-4 block font-semibold text-gold">Message<textarea className={input} rows={3} value={msg} onChange={e => setMsg(e.target.value)} /></label>
        <button onClick={send} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-goldbg font-bold text-black"><MessageCircle size={18} /> Send enquiry on WhatsApp</button>
        <p className="mt-3 text-sm text-gold">Opens WhatsApp with your message filled in. Nothing is stored on this website.</p>
      </div>
    </section></>
}
function Footer() {
  return <footer className="border-t border-gold/30 bg-cream">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
      <div><Logo /><p className="mt-4 text-gold">Premium platinum-cure silicone air fryer liners — round Ø 220 mm and square 22 × 23 cm.</p></div>
      <div><p className="font-bold uppercase tracking-widest text-gold">Explore</p>{nav.slice(1).map(([l, h]) => <a key={h} href={h} className="mt-2 block text-lg text-gold hover:underline underline-offset-4">{l}</a>)}</div>
      <div><p className="font-bold uppercase tracking-widest text-gold">Order</p>
        <a href={orderWa('silicone air fryer liner')} target="_blank" rel="noreferrer" className="mt-2 block text-lg text-gold hover:underline underline-offset-4">WhatsApp (after payment)</a>
        <a href={amazonWa} target="_blank" rel="noreferrer" className="mt-2 block text-lg text-gold hover:underline underline-offset-4">Amazon</a>
        <a href="mailto:support.morpherahome@gmail.com" className="mt-2 block text-lg text-gold hover:underline underline-offset-4">support.morpherahome@gmail.com</a></div>
      <div><p className="font-bold uppercase tracking-widest text-gold">Visit</p><p className="mt-2 text-lg text-gold">New Hafeezpet, Miyapur, Hyderabad<br />Mon–Sat 24 hours · Sunday closed<br /><a className="hover:underline underline-offset-4" href="https://instagram.com/morphera.home" target="_blank" rel="noreferrer">@morphera.home</a></p></div>
    </div>
    <div className="border-t border-gold/25 py-5 text-center text-sm text-gold">© 2026 Morphera Home · Premium home &amp; kitchen essentials · Website by StaffArc</div>
    <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-2 sm:hidden">
      <a href={orderWa('silicone air fryer liner')} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-goldbg font-bold text-black shadow-lg"><MessageCircle size={18} /> WhatsApp order</a>
      <a href={amazonWa} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-gold bg-cream font-bold text-gold shadow-lg"><ShoppingCart size={18} /> Amazon</a>
    </div>
  </footer>
}
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const product = products.find(p => path === `/products/${p.slug}`)
  return <div className="min-h-screen bg-cream pb-16 sm:pb-0">
    <Header path={path} />
    <main>
      {path === '/' && <Home />}
      {path === '/products' && <ProductsPage />}
      {product && <ProductPage p={product} />}
      {path === '/how-to-use' && <HowToUse />}
      {path === '/about' && <About />}
      {path === '/contact' && <Contact />}
      {!['/', '/products', '/how-to-use', '/about', '/contact'].includes(path) && !product &&
        <section className="mx-auto max-w-3xl px-4 py-20 text-center"><h1 className="font-serif text-6xl text-gold">Page not found</h1><p className="mt-4 text-xl text-gold">Try the products page, or message us on WhatsApp.</p><a href="/products" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-goldbg px-6 font-bold text-black">See products</a></section>}
    </main>
    <Footer />
  </div>
}
