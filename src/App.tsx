import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import QRCode from 'qrcode'
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Flame, Leaf, Menu, MessageCircle, Recycle, Ruler, ShieldCheck, ShoppingCart, UtensilsCrossed, WashingMachine, X } from 'lucide-react'
import { CONFIG, upiReady } from './config'

const wa = (m: string) => `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(m)}`
type P = { slug: string; name: string; shape: string; size: string; fit: string; price: number | null; img: string; food: string; gallery: string[]; desc: string }
const products: P[] = [
  { slug: 'round-liner', name: 'Round Liner', shape: 'Round basket', size: 'Ø 220 mm', fit: 'Fits 5L+ air fryers', price: CONFIG.PRICE_ROUND, img: '/img/v11/round-single.webp', food: '/img/board/round-food-crop.webp', gallery: ['/img/v11/round-single.webp', '/img/board/round-food-crop.webp', '/img/round-hero.webp', '/img/round-side.webp', '/img/round-details.webp', '/img/round-pair.webp', '/img/v11/pair-folded.webp'], desc: 'For round baskets. 60 mm deep, side handles, raised ribbed base.' },
  { slug: 'square-liner', name: 'Square Liner', shape: 'Square basket', size: '22 × 23 cm', fit: 'Fits 5.5L+ air fryers', price: CONFIG.PRICE_SQUARE, img: '/img/square-single.webp', food: '/img/board/square-food-crop.webp', gallery: ['/img/square-single.webp', '/img/board/square-food-crop.webp', '/img/square-size-clean.webp', '/img/square-pair.webp', '/img/square-food-clean.webp', '/img/v11/pair-folded.webp', '/img/v11/pair-white.webp'], desc: 'For square baskets. 19 × 19 cm base, 60 mm deep, side handles.' },
]
const priceText = (p: P) => p.price ? `₹${p.price}` : 'Price confirmed on WhatsApp'

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }), { threshold: .08, rootMargin: '0px 0px 120px 0px' })
    io.observe(el)
    const t = setTimeout(() => el.classList.add('in'), 2500)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

function Logo({ footer = false }: { footer?: boolean }) {
  return <a href="/" className="flex shrink-0 items-center gap-3" aria-label="Morphera Home">
    <img src="/img/logo-mark-gold.png" alt="" className={footer ? 'h-14 w-auto object-contain' : 'h-10 w-auto object-contain sm:h-12'} />
    <span className={`font-serif tracking-[.14em] text-gold ${footer ? 'text-[30px]' : 'text-[20px] sm:text-[25px]'}`}>MORPHERA</span>
  </a>
}
const nav = [['Round', '/products/round-liner'], ['Square', '/products/square-liner'], ['Care', '/how-to-use'], ['Company', '/about']]
function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  return <>
    <header className="sticky top-0 z-50 border-b hairline bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-10">
        <Logo />
        <nav className="hidden items-center gap-10 lg:flex">{nav.map(([l, h]) => <a key={h} href={h} className={`text-[12px] font-semibold uppercase tracking-[.18em] text-gold hover:text-goldbright ${path === h ? 'underline underline-offset-8 decoration-goldbright' : ''}`}>{l}</a>)}</nav>
        <div className="flex items-center gap-2">
          <a href="/checkout" className="btn btn-gold !hidden !min-h-10 !px-4 !py-2 text-sm sm:!inline-flex"><ShoppingCart size={16} /> Buy now</a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-full border hairline text-gold lg:hidden">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="border-t hairline bg-cream px-6 py-4 lg:hidden">
        {nav.map(([l, h]) => <a key={h} href={h} className="block border-b hairline py-4 font-serif text-[28px] text-gold last:border-0">{l}</a>)}
        <a href="/contact" className="block py-4 font-serif text-[28px] text-gold">Contact</a>
        <a href="/checkout" className="btn btn-gold my-4">Buy now</a>
      </nav>}
    </header>
  </>
}

function BuyButtons({ p, compact = false }: { p: P; compact?: boolean }) {
  return <div className="flex flex-wrap gap-2 sm:gap-3">
    <a href={`/checkout?product=${p.slug}`} className="btn btn-gold">Buy now <ArrowRight size={15} /></a>
    <a href={CONFIG.AMAZON_URL || wa('Hi Morphera Home, please share your Amazon buying link.')} target="_blank" rel="noreferrer" className="btn btn-line">Amazon <ArrowUpRight size={14} /></a>
  </div>
}

function ProductPanel({ p }: { p: P; flip?: boolean }) {
  return <Reveal className="h-full"><article className="flex h-full flex-col bg-milk p-6 sm:p-9">
    <a href={`/products/${p.slug}`} className="img-zoom block overflow-hidden rounded-[12px] bg-white">
      <img src={p.img} alt={`${p.name} silicone air fryer liner`} className="aspect-[4/3] w-full object-contain p-5 sm:p-8" loading="lazy" />
    </a>
    <p className="eyebrow mt-8 text-goldbright">{p.shape}</p>
    <h3 className="mt-3 font-serif text-[34px] leading-tight tracking-[.03em] text-gold">{p.name}</h3>
    <p className="mt-2 text-[15px] leading-relaxed text-gold">{p.size} · 60 mm deep · {p.fit.toLowerCase()} · heat resistant up to 220°C.</p>
    <p className="mt-3 text-[15px] leading-relaxed text-gold">{p.desc}</p>
    <div className="mt-6 grid grid-cols-3 gap-2" aria-label={`${p.name} more photos`}>
      {p.gallery.slice(1, 4).map((g, i) => <a key={g} href={`/products/${p.slug}`} className="img-zoom overflow-hidden rounded-[8px] bg-white">
        <img src={g} alt={`${p.name} view ${i + 2}`} className="aspect-[4/3] w-full object-cover" loading="lazy" /></a>)}
    </div>
    <p className="mt-4 font-normal text-gold">{priceText(p)}</p>
    <div className="mt-auto pt-7"><BuyButtons p={p} compact /></div>
    <a href={`/products/${p.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-normal text-gold underline decoration-goldbright underline-offset-6">All photos &amp; details <ArrowRight size={15} /></a>
  </article></Reveal>
}

const features = [
  [ShieldCheck, '100% food-grade', 'Premium platinum-cure silicone'],
  [Flame, 'Up to 220°C', 'Heat resistant for daily cooking'],
  [Leaf, 'BPA free', 'Made for food contact'],
  [Recycle, 'Reusable', 'Wash, dry, fold, use again'],
  [WashingMachine, 'Dishwasher safe', 'No scrubbing the basket'],
  [UtensilsCrossed, 'Protects basket', 'Drips stay in the liner'],
] as const

function SizeFinder() {
  const [shape, setShape] = useState<'round' | 'square'>('round')
  const p = products[shape === 'round' ? 0 : 1]
  return <div className="rounded-[6px] border hairline bg-milk p-5 sm:p-10">
    <p className="eyebrow text-goldbright">Size finder</p>
    <h3 className="mt-3 font-serif text-[34px] leading-tight text-gold">What shape is your basket?</h3>
    <div className="mt-6 grid grid-cols-2 gap-3" role="tablist" aria-label="Basket shape">
      {(['round', 'square'] as const).map(s => <button key={s} role="tab" aria-selected={shape === s} onClick={() => setShape(s)} className={`min-h-11 rounded-[4px] px-3 text-sm border-[1.5px] px-4 font-bold capitalize transition ${shape === s ? 'border-goldbg bg-goldbg text-black' : 'hairline text-gold hover:border-goldbright'}`}>{s} basket</button>)}
    </div>
    <div className="mt-7 flex items-center gap-5">
      <img src={p.img} alt={p.name} className="h-24 w-28 shrink-0 rounded-[12px] bg-white object-contain p-2" />
      <div>
        <p className="font-serif text-3xl text-gold">{p.name} · {p.size}</p>
        <p className="mt-1 text-lg text-gold">{p.fit}. Measure the inside of your basket and leave a little space for hot air.</p>
      </div>
    </div>
    <div className="mt-7"><BuyButtons p={p} compact /></div>
  </div>
}

const homeGallery: [string, string, string][] = [
  ['/img/board/round-food-crop.webp', 'Round liner, loaded', 'Wings sit above the drips on the raised ribbed base.'],
  ['/img/board/square-food-crop.webp', 'Square liner, loaded', 'More corner room for family-size batches.'],
  ['/img/round-details.webp', 'Handles and depth', 'Side handles and a 60 mm wall keep lifting controlled.'],
  ['/img/square-size-clean.webp', 'Measure before you order', 'Square: 22 × 23 cm outside, 19 × 19 cm base.'],
  ['/img/v11/pair-folded.webp', 'Folded for storage', 'Flexible silicone folds down after washing and drying.'],
  ['/img/round-pair.webp', 'Both shapes', 'Round Ø 220 mm and square 22 × 23 cm.'],
]
function ImageGallery({ compact = false }: { compact?: boolean }) {
  const items = compact ? homeGallery.slice(0, 3) : homeGallery
  return <section className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-24">
    <Reveal><div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className="eyebrow text-goldbright">See it up close</p>
        <h2 className="mt-4 font-serif text-[38px] leading-tight text-gold sm:text-5xl">In the basket, on the table</h2></div>
      <a href="/products" className="btn btn-line">View products <ArrowRight size={15} /></a>
    </div></Reveal>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([src, title, caption], i) => <Reveal key={src} className={i === 0 && !compact ? 'sm:col-span-2 lg:col-span-1' : ''}>
        <figure className="img-zoom group overflow-hidden rounded-[12px] border hairline bg-white">
          <img src={src} alt={title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
          <figcaption className="bg-milk px-5 py-4">
            <strong className="font-serif text-[21px] font-normal text-gold">{title}</strong>
            <span className="mt-1 block text-sm leading-relaxed text-gold">{caption}</span>
          </figcaption>
        </figure></Reveal>)}
    </div>
  </section>
}

function Home() {
  return <>
    {/* HERO — B Caraway minimal: centred, product is the hero */}
    <section className="mx-auto max-w-6xl px-5 pt-16 text-center sm:px-10 lg:pt-24">
      <div className="hero-in">
        <p className="eyebrow text-goldbright">Morphera Home · Hyderabad</p>
        <h1 className="mx-auto mt-6 max-w-[16ch] font-serif text-[42px] leading-[1.08] tracking-[.02em] text-gold sm:text-6xl lg:text-[68px]">
          The liner your air fryer was missing
        </h1>
        <p className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-gold">
          Premium platinum-cure silicone. Two shapes, one job: crisp food, clean basket, no scrubbing.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="/products" className="btn btn-gold">Buy now <ArrowRight size={15} /></a>
          <a href="/how-to-use" className="btn btn-line"><Ruler size={15} /> Check your size</a>
        </div>
      </div>
      <div className="hero-in-2 mx-auto mt-14 max-w-[880px] overflow-hidden rounded-[12px] bg-white">
        <img src="/img/v11/pair-white.webp" alt="Round and square Morphera silicone air fryer liners" className="aspect-[16/10] w-full object-contain p-4 sm:aspect-[16/9] sm:p-8" />
      </div>
      <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 divide-x divide-[rgba(184,134,11,.32)] border-y hairline py-6">
        {[['Ø 220 mm', 'Round · 5L+'], ['22 × 23 cm', 'Square · 5.5L+'], ['220°C', 'Heat resistant']].map(([a, b], i) =>
          <div key={a} className={i ? 'px-2 sm:px-5' : 'px-2'}><dt className="font-serif text-[19px] whitespace-nowrap text-gold sm:text-[28px]">{a}</dt><dd className="mt-1.5 text-[10px] font-semibold whitespace-nowrap uppercase tracking-[.1em] text-goldbright sm:text-[11px] sm:tracking-[.18em]">{b}</dd></div>)}
      </dl>
    </section>

    {/* SHOP — hairline-divided minimal cards */}
    <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-10 lg:pt-28">
      <Reveal><div className="text-center">
        <p className="eyebrow text-goldbright">The range</p>
        <h2 className="mt-4 font-serif text-[38px] leading-tight text-gold sm:text-5xl">Two shapes. Your basket decides.</h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-lg leading-relaxed text-gold">Tap a product to see every photo, the size details and how to order.</p>
      </div></Reveal>
      <div className="mt-12 grid gap-px border hairline bg-[rgba(184,134,11,.32)] md:grid-cols-2">
        <ProductPanel p={products[0]} />
        <ProductPanel p={products[1]} />
      </div>
    </section>

    <ImageGallery />

    {/* FEATURES */}
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
      <Reveal><p className="eyebrow text-center text-goldbright">Why Morphera</p>
        <h2 className="mt-4 text-center font-serif text-[38px] leading-tight text-gold sm:text-5xl">Made for the everyday fry</h2></Reveal>
      <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([Icon, t, d]) => <Reveal key={t}><div className="border-t hairline pt-6">
          <Icon size={24} className="text-goldbright" strokeWidth={1.5} />
          <h3 className="mt-4 font-serif text-[24px] text-gold">{t}</h3>
          <p className="mt-1.5 leading-relaxed text-gold">{d}</p>
        </div></Reveal>)}
      </div>
      <Reveal className="mx-auto mt-16 max-w-3xl"><SizeFinder /></Reveal>
    </section>

    {/* FOOD + HOW */}
    <section className="border-y hairline bg-milk">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-10 lg:grid-cols-2 lg:py-28">
        <Reveal><div className="grid gap-4">
          <div className="img-zoom overflow-hidden rounded-[12px]">
            <img src="/img/board/round-food-crop.webp" alt="Food cooking in Morphera round silicone liner" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="img-zoom overflow-hidden rounded-[12px] bg-white"><img src="/img/board/square-food-crop.webp" alt="Food cooking in Morphera square silicone liner" className="aspect-[4/3] w-full object-cover" loading="lazy" /></div>
            <div className="img-zoom overflow-hidden rounded-[12px] bg-white"><img src="/img/v11/pair-folded.webp" alt="Morphera liners folded for storage" className="aspect-[4/3] w-full object-contain p-3" loading="lazy" /></div>
          </div>
        </div></Reveal>
        <Reveal><div>
          <p className="eyebrow text-goldbright">How it works</p>
          <h2 className="mt-4 font-serif text-[38px] leading-tight text-gold sm:text-5xl">The mess stays in the liner</h2>
          <ol className="mt-10">
            {[['Place', 'Set the liner flat inside the basket. Leave a little space around it for hot air.'],
              ['Cook', 'Cook as usual, up to 220°C. Handles stay clear of the food.'],
              ['Lift & wash', 'Lift the batch out by the handles. Wash the liner or put it in the dishwasher, dry, fold into a drawer.']].map(([t, d], i) =>
              <li key={t} className="flex gap-6 border-t hairline py-6 last:border-b">
                <span className="font-serif text-[30px] leading-none text-goldbright">{i + 1}</span>
                <span><strong className="font-serif text-[24px] font-normal text-gold">{t}</strong>
                  <span className="mt-1 block leading-relaxed text-gold">{d}</span></span>
              </li>)}
          </ol>
        </div></Reveal>
      </div>
    </section>

    {/* ORDER PROCESS */}
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
      <Reveal><p className="eyebrow text-center text-goldbright">Ordering</p>
        <h2 className="mx-auto mt-4 max-w-[22ch] text-center font-serif text-[38px] leading-tight text-gold sm:text-5xl">Order here, confirm on WhatsApp</h2></Reveal>
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {[['Your details', 'Delivery name, mobile number and full address at checkout.'],
          ['UPI QR + UTR', 'Pay by QR with GPay, PhonePe or Paytm, then enter the UTR number.'],
          ['WhatsApp order', 'Submit and the full order reaches Morphera on WhatsApp for confirmation.']].map(([t, d], i) =>
          <Reveal key={t}><div className="rounded-[6px] border hairline bg-milk p-7">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-goldbg font-serif text-lg text-black">{i + 1}</span>
            <h3 className="mt-5 font-serif text-[26px] text-gold">{t}</h3>
            <p className="mt-2 leading-relaxed text-gold">{d}</p>
          </div></Reveal>)}
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <a href="/checkout" className="btn btn-gold">Start checkout <ArrowRight size={15} /></a>
        <a href={CONFIG.AMAZON_URL || wa('Hi Morphera Home, please share your Amazon buying link.')} target="_blank" rel="noreferrer" className="btn btn-line">Order on Amazon <ArrowUpRight size={14} /></a>
      </div>
    </section>

    {/* FAQ */}
    <section className="mx-auto max-w-3xl px-5 pb-24 sm:px-10">
      <Reveal><p className="eyebrow text-center text-goldbright">Questions</p>
        <h2 className="mt-4 text-center font-serif text-[38px] text-gold sm:text-5xl">Before you order</h2></Reveal>
      <div className="mt-12">
        {[['Which size should I buy?', 'Round basket: Round Liner Ø 220 mm, fits 5L+. Square basket: Square Liner 22 × 23 cm (19 × 19 cm base), fits 5.5L+. Measure the inside of your basket first and leave a little space around the liner.'],
          ['Is it safe at high temperature?', 'The liner is premium platinum-cure, 100% food-grade silicone, BPA free, heat resistant up to 220°C.'],
          ['How do I clean it?', 'Wash with soap and water or put it in the dishwasher. Dry fully, then fold it for storage.'],
          ['How does ordering work?', 'Buy now on this website: enter delivery details, pay by UPI QR, enter the UTR number and submit — the order reaches Morphera on WhatsApp for confirmation. You can also order on Amazon.'],
          ['What if I am not sure about the fit?', 'Message Morphera on WhatsApp with your air fryer model and basket measurements before paying.']].map(([q, a]) =>
          <details key={q} className="group border-t hairline last:border-b">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-serif text-[23px] text-gold">{q}<span className="text-[28px] leading-none text-goldbright transition group-open:rotate-45">+</span></summary>
            <p className="max-w-3xl pb-7 leading-relaxed text-gold">{a}</p>
          </details>)}
      </div>
    </section>
  </>
}

function Gallery({ p }: { p: P }) {
  const [i, setI] = useState(0)
  return <div>
    <div className="relative overflow-hidden rounded-[12px] border hairline bg-white">
      <img src={p.gallery[i]} alt={`${p.name} photo ${i + 1} of ${p.gallery.length}`} className="aspect-[4/3] w-full object-contain p-6 sm:p-10" />
      <button aria-label="Previous photo" onClick={() => setI((i - 1 + p.gallery.length) % p.gallery.length)} className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-goldbg text-black transition hover:scale-105"><ChevronLeft /></button>
      <button aria-label="Next photo" onClick={() => setI((i + 1) % p.gallery.length)} className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-goldbg text-black transition hover:scale-105"><ChevronRight /></button>
      <span className="absolute right-4 bottom-4 rounded-full bg-goldbg px-3 py-1 text-[12px] font-bold text-black">{i + 1} / {p.gallery.length}</span>
    </div>
    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
      {p.gallery.map((g, j) => <button key={g} onClick={() => setI(j)} aria-label={`Photo ${j + 1}`} className={`shrink-0 overflow-hidden rounded-[10px] border-2 bg-white transition ${j === i ? 'border-goldbright' : 'hairline opacity-70 hover:opacity-100'}`}>
        <img src={g} alt="" className="h-16 w-20 object-contain p-1" loading="lazy" /></button>)}
    </div>
  </div>
}

function ProductPage({ p }: { p: P }) {
  const other = products.find(x => x.slug !== p.slug)!
  const specs: [string, string][] = [['Size', p.size], ['Depth', '60 mm'], ['Fit', p.fit], ['Material', 'Premium platinum-cure silicone'], ['Heat resistance', 'Up to 220°C'], ['Colour', 'Matte black'], ['Care', 'Dishwasher safe · BPA free']]
  return <>
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:py-16">
      <p className="text-[12px] font-bold uppercase tracking-[.22em] text-goldbright"><a href="/products" className="underline underline-offset-4">Shop</a> &nbsp;/&nbsp; {p.name}</p>
      <div className="mt-8 grid items-start gap-12 lg:grid-cols-2">
        <Gallery p={p} />
        <div className="lg:sticky lg:top-32">
          <p className="eyebrow text-goldbright">{p.shape} · {p.fit}</p>
          <h1 className="mt-4 font-serif text-[52px] leading-[1.05] tracking-[.02em] text-gold sm:text-6xl">{p.name}</h1>
          <p className="mt-4 font-serif text-[28px] text-goldbright">{p.size} · 60 mm deep</p>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-gold">{p.desc} 100% food-grade, BPA free and reusable — made to protect your air fryer basket.</p>
          <p className="mt-6 text-xl font-bold text-gold">{priceText(p)}</p>
          <div className="mt-7"><BuyButtons p={p} /></div>
          <p className="mt-5 flex gap-2.5 leading-relaxed text-gold"><MessageCircle className="mt-0.5 shrink-0 text-goldbright" size={19} />
            Buy now: enter delivery details, pay by UPI QR, enter the UTR number — your order reaches Morphera on WhatsApp.</p>
          <dl className="mt-10 divide-y divide-[rgba(184,134,11,.32)] border-y hairline">
            {specs.map(([k, v]) => <div key={k} className="flex justify-between gap-6 py-3.5">
              <dt className="text-[12px] font-bold uppercase tracking-[.18em] text-goldbright">{k}</dt>
              <dd className="text-right font-medium text-gold">{v}</dd></div>)}
          </dl>
          <div className="mt-6 rounded-[12px] bg-goldbg p-5 text-black">
            <strong className="font-serif text-xl">Check dimensions before purchasing.</strong>
            <p className="mt-1">Measure the inside of your basket. Leave a little space around the liner for hot air to circulate.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      <p className="eyebrow text-goldbright">More views</p>
      <h2 className="mt-3 font-serif text-[36px] text-gold">{p.name} from every side</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {p.gallery.slice(1).map((g, i) => <figure key={g} className="img-zoom overflow-hidden rounded-[12px] border hairline bg-white">
          <img src={g} alt={`${p.name} detail view ${i + 2}`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
        </figure>)}
      </div>
    </section>
    <section className="border-t hairline bg-milk">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <h2 className="font-serif text-[36px] text-gold">The other shape</h2>
        <div className="mt-8 max-w-xl border hairline"><ProductPanel p={other} /></div>
      </div>
    </section>
  </>
}

function Checkout() {
  const q = new URLSearchParams(location.search)
  const initial = products.find(p => p.slug === q.get('product')) || products[0]
  const [slug, setSlug] = useState(initial.slug); const [qty, setQty] = useState(1)
  const [f, setF] = useState({ name: '', phone: '', address: '', city: '', state: '', pin: '', note: '' })
  const [utr, setUtr] = useState(''); const [step, setStep] = useState(1); const [err, setErr] = useState(''); const [qr, setQr] = useState('')
  const p = products.find(x => x.slug === slug)!; const total = p.price ? p.price * qty : null
  const upiLink = useMemo(() => upiReady()
    ? `upi://pay?pa=${encodeURIComponent(CONFIG.UPI_ID)}&pn=${encodeURIComponent(CONFIG.UPI_PAYEE_NAME)}&cu=INR${total ? `&am=${total}` : ''}&tn=${encodeURIComponent('Morphera ' + p.name + ' x' + qty)}`
    : 'Morphera Home — UPI ID pending. Please confirm payment on WhatsApp.', [p, qty, total])
  useEffect(() => { QRCode.toDataURL(upiLink, { width: 520, margin: 2, color: { dark: '#000000', light: '#ffffff' } }).then(setQr).catch(() => setQr('')) }, [upiLink])
  const set = (k: string, v: string) => setF({ ...f, [k]: v })
  const validDetails = () => {
    if (f.name.trim().length < 3) return 'Enter your full name'
    if (!/^[6-9]\d{9}$/.test(f.phone.trim())) return 'Enter a valid 10-digit mobile number'
    if (f.address.trim().length < 10) return 'Enter full address with house / street'
    if (!f.city.trim()) return 'Enter city'
    if (!f.state.trim()) return 'Enter state'
    if (!/^\d{6}$/.test(f.pin.trim())) return 'Enter 6-digit PIN code'
    return ''
  }
  const next = () => { const e = validDetails(); setErr(e); if (!e) { setStep(2); scrollTo(0, 0) } }
  const submit = () => {
    if (!/^[A-Za-z0-9]{12}$/.test(utr.trim())) { setErr('Enter the 12-digit UTR / reference number from your UPI app'); return }
    setErr('')
    const msg = `New Morphera order\n\nProduct: ${p.name} (${p.size}, ${p.fit})\nQuantity: ${qty}\n${total ? `Amount paid: ₹${total}\n` : ''}UTR number: ${utr.trim()}\n\nName: ${f.name}\nPhone: ${f.phone}\nAddress: ${f.address}\nCity: ${f.city}\nState: ${f.state}\nPIN: ${f.pin}${f.note ? `\nNote: ${f.note}` : ''}\n\nPlease confirm my order.`
    window.open(wa(msg), '_blank'); setStep(3); scrollTo(0, 0)
  }
  const input = 'mt-1.5 w-full rounded-[4px] border hairline bg-cream px-4 py-3.5 text-lg text-gold outline-none transition focus:border-goldbright'
  const label = 'block font-bold text-gold'
  return <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 lg:py-16">
    <p className="eyebrow text-goldbright">Morphera Home</p>
    <h1 className="mt-4 font-serif text-[48px] leading-tight text-gold sm:text-6xl">Checkout</h1>
    <ol className="mt-9 grid grid-cols-3 gap-2 sm:gap-3">
      {['Your details', 'Pay by UPI QR', 'UTR & submit'].map((s, i) =>
        <li key={s} className={`rounded-[4px] px-2 py-3 text-center text-[13px] font-bold sm:text-sm ${step >= i + 1 ? 'bg-goldbg text-black' : 'border hairline text-gold'}`}>{i + 1}. {s}</li>)}
    </ol>
    {err && <p role="alert" className="mt-6 rounded-[4px] bg-goldbg px-4 py-3.5 font-bold text-black">{err}</p>}
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
      <div className="rounded-[12px] border hairline bg-milk p-6 sm:p-10">
        {step === 1 && <>
          <h2 className="font-serif text-4xl text-gold">Delivery details</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className={`${label} sm:col-span-2`}>Product
              <select className={input} value={slug} onChange={e => setSlug(e.target.value)}>
                {products.map(x => <option key={x.slug} value={x.slug}>{x.name} — {x.size} · {x.fit}</option>)}
              </select></label>
            <label className={label}>Quantity
              <select className={input} value={qty} onChange={e => setQty(+e.target.value)}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n}>{n}</option>)}
              </select></label>
            <label className={label}>Full name
              <input className={input} value={f.name} onChange={e => set('name', e.target.value)} autoComplete="name" /></label>
            <label className={label}>Mobile / WhatsApp number
              <input className={input} inputMode="numeric" maxLength={10} value={f.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, ''))} autoComplete="tel" placeholder="10-digit number" /></label>
            <label className={`${label} sm:col-span-2`}>Full address
              <textarea className={input} rows={3} value={f.address} onChange={e => set('address', e.target.value)} placeholder="House no, street, area, landmark" /></label>
            <label className={label}>City<input className={input} value={f.city} onChange={e => set('city', e.target.value)} /></label>
            <label className={label}>State<input className={input} value={f.state} onChange={e => set('state', e.target.value)} /></label>
            <label className={label}>PIN code
              <input className={input} inputMode="numeric" maxLength={6} value={f.pin} onChange={e => set('pin', e.target.value.replace(/\D/g, ''))} /></label>
            <label className={label}>Note (optional)
              <input className={input} value={f.note} onChange={e => set('note', e.target.value)} placeholder="Air fryer model / size" /></label>
          </div>
          <button onClick={next} className="btn btn-gold mt-8 w-full">Continue to payment <ArrowRight size={15} /></button>
        </>}
        {step === 2 && <>
          <h2 className="font-serif text-4xl text-gold">Pay by UPI</h2>
          <p className="mt-3 text-lg leading-relaxed text-gold">Scan with any UPI app — GPay, PhonePe, Paytm.{total ? ` Amount: ₹${total}.` : ' Confirm the amount on WhatsApp before paying.'}</p>
          <div className="relative mx-auto mt-8 w-fit rounded-[12px] border hairline bg-white p-5">
            {qr && <img src={qr} alt="UPI payment QR code" className="h-64 w-64" />}
            {!upiReady() && <p className="absolute inset-x-5 bottom-5 rounded-[4px] bg-goldbg px-3 py-2.5 text-center text-sm font-bold text-black">UPI ID pending from company — confirm on WhatsApp before paying</p>}
          </div>
          <p className="mt-5 text-center text-gold">{upiReady()
            ? <>UPI ID: <strong>{CONFIG.UPI_ID}</strong> · {CONFIG.UPI_PAYEE_NAME}</>
            : 'Payment QR will activate once Morphera shares its UPI ID.'}</p>
          {upiReady() && <a href={upiLink} className="btn btn-line mx-auto mt-5 flex w-fit">Open UPI app to pay</a>}
          <div className="mt-10 border-t hairline pt-8">
            <label className={label}>UTR / reference number after payment
              <input className={input} value={utr} onChange={e => setUtr(e.target.value.trim())} placeholder="12-digit UTR from your UPI app" maxLength={12} /></label>
            <p className="mt-2 text-gold">Find it in your UPI app payment history. We verify payment with this number.</p>
            <button onClick={submit} className="btn btn-gold mt-6 w-full"><MessageCircle size={18} /> Submit order on WhatsApp</button>
            <button onClick={() => setStep(1)} className="mt-3 w-full py-2 font-bold text-gold underline underline-offset-4">Back to details</button>
          </div>
        </>}
        {step === 3 && <div className="py-10 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-goldbg text-black"><Check size={30} /></span>
          <h2 className="mt-6 font-serif text-5xl text-gold">Order sent to WhatsApp</h2>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-gold">Press send in WhatsApp if the message is not sent yet. Morphera will verify your UTR <strong>{utr}</strong> and confirm dispatch in chat.</p>
          <a href="/" className="btn btn-gold mt-8">Back to home</a>
        </div>}
      </div>
      <aside className="rounded-[12px] border hairline bg-milk p-6 sm:p-7">
        <h2 className="font-serif text-3xl text-gold">Order summary</h2>
        <div className="mt-5 overflow-hidden rounded-[12px] bg-white">
          <img src={p.img} alt={p.name} className="aspect-[4/3] w-full object-contain p-4" /></div>
        <dl className="mt-5 space-y-2.5 text-lg text-gold">
          <div className="flex justify-between"><dt>{p.name}</dt><dd className="font-bold">{p.size}</dd></div>
          <div className="flex justify-between"><dt>Quantity</dt><dd className="font-bold">{qty}</dd></div>
          <div className="flex justify-between border-t hairline pt-3"><dt>Amount</dt><dd className="font-bold">{total ? `₹${total}` : 'On WhatsApp'}</dd></div>
        </dl>
        <p className="mt-5 flex gap-2.5 leading-relaxed text-gold"><ShieldCheck className="mt-0.5 shrink-0 text-goldbright" size={19} />
          Your details go only to Morphera on WhatsApp. Nothing is stored on this website.</p>
      </aside>
    </div>
  </section>
}

function Head({ t, s }: { t: string; s: string }) {
  return <div className="mx-auto max-w-3xl px-4 pt-16 text-center sm:px-10 lg:pt-24">
    <p className="eyebrow text-goldbright">Morphera Home</p>
    <h1 className="mt-5 font-serif text-[44px] leading-[1.1] tracking-[.02em] text-gold sm:text-6xl">{t}</h1>
    <p className="mt-4 text-xl leading-relaxed text-gold">{s}</p>
  </div>
}
function ProductsPage() {
  return <><Head t="Shop" s="Two shapes. Your basket shape decides — measure the inside first." />
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10 lg:py-20">
      <div className="grid gap-px border hairline bg-[rgba(184,134,11,.32)] md:grid-cols-2">
        <ProductPanel p={products[0]} /><ProductPanel p={products[1]} />
      </div>
      <Reveal className="mx-auto mt-14 max-w-3xl"><SizeFinder /></Reveal>
    </section><ImageGallery compact /></>
}
function How() {
  return <><Head t="Size guide" s="Most liner problems are size problems. Measure the inside of your basket before ordering." />
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-8 lg:py-20">
      <div className="grid gap-6 sm:grid-cols-2">
        {products.map(p => <Reveal key={p.slug}><article className="overflow-hidden rounded-[12px] border hairline bg-milk">
          <div className="bg-white"><img src={p.gallery[1]} alt={`${p.name} size`} className="aspect-[4/3] w-full object-contain p-6" loading="lazy" /></div>
          <div className="p-7">
            <h2 className="font-serif text-4xl text-gold">{p.name}</h2>
            <p className="mt-2 font-serif text-2xl text-goldbright">{p.size} · 60 mm deep</p>
            <p className="mt-3 text-lg leading-relaxed text-gold">{p.fit}. {p.slug === 'square-liner' ? 'Base is 19 × 19 cm.' : 'Basket inside should be a little wider than 220 mm.'} Check basket depth so the lid closes.</p>
            <div className="mt-6"><BuyButtons p={p} compact /></div>
          </div></article></Reveal>)}
      </div>
      <Reveal><div className="mt-10 rounded-[12px] bg-goldbg p-7 text-black sm:p-10">
        <h2 className="font-serif text-4xl">Before you pay</h2>
        <ul className="mt-5 space-y-3 text-lg">
          {['Measure the inside width and depth of your basket, not the outside.', 'Leave a little space around the liner for hot air to circulate.', 'Not sure? Send your air fryer model and measurements on WhatsApp first.'].map(x =>
            <li key={x} className="flex gap-3"><Check className="mt-1 shrink-0" size={19} />{x}</li>)}
        </ul>
      </div></Reveal>
      <Reveal><div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[['/img/v11/pair-white.webp', 'Place the liner in the basket'], ['/img/board/round-food-crop.webp', 'Cook without basket drips'], ['/img/v11/pair-folded.webp', 'Wash, dry and fold away']].map(([src, alt]) =>
          <figure key={src} className="img-zoom overflow-hidden rounded-[12px] border hairline bg-white">
            <img src={src} alt={alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <figcaption className="bg-milk px-4 py-3 font-serif text-[19px] text-gold">{alt}</figcaption>
          </figure>)}
      </div></Reveal>
      <Reveal><div className="mt-10 grid gap-6 sm:grid-cols-3">
        {[['Place', 'Liner flat in the basket, handles clear of food.'], ['Cook', 'As usual, up to 220°C.'], ['Wash & fold', 'Soap and water or dishwasher. Dry fully, fold away.']].map(([t, d], i) =>
          <div key={t} className="border-t hairline pt-6">
            <p className="font-serif text-4xl text-goldbright">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 font-serif text-3xl text-gold">{t}</h3><p className="mt-2 text-lg text-gold">{d}</p>
          </div>)}
      </div></Reveal>
    </section></>
}
const company: [string, string][] = [
  ['Company', 'Morphera Home — premium home & kitchen essentials'],
  ['Address', 'New Hafeezpet, Miyapur, Hyderabad'],
  ['WhatsApp orders', '+91 90598 78774'],
  ['Email', 'support.morpherahome@gmail.com'],
  ['Instagram', '@morphera.home'],
  ['Website', 'www.morpherahome.in'],
  ['Hours', 'Monday–Saturday 24 hours · Sunday closed'],
  ['Products', 'Silicone air fryer liners — round Ø 220 mm, square 22 × 23 cm'],
]
function CompanyTable({ rows }: { rows: [string, string][] }) {
  return <dl className="divide-y divide-[rgba(184,134,11,.32)] border-y hairline">
    {rows.map(([k, v]) => <div key={k} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr]">
      <dt className="text-[12px] font-bold uppercase tracking-[.2em] text-goldbright">{k}</dt>
      <dd className="min-w-0 text-lg font-medium break-words text-gold [overflow-wrap:anywhere]">{v}</dd></div>)}
  </dl>
}
function About() {
  return <><Head t="Company details" s="Morphera Home provides premium home & kitchen essentials from Hyderabad." />
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-8 lg:py-20">
      <Reveal><div className="img-zoom mb-12 overflow-hidden rounded-[12px] border hairline bg-white">
        <img src="/img/v11/pair-white.webp" alt="Morphera round and square silicone liners" className="aspect-[16/9] w-full object-contain p-6" loading="lazy" />
      </div></Reveal>
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {[['/img/board/round-food-crop.webp', 'Round liner with food'], ['/img/board/square-food-crop.webp', 'Square liner with food'], ['/img/round-details.webp', 'Liner handles and depth']].map(([src, alt]) =>
          <figure key={src} className="img-zoom overflow-hidden rounded-[12px] border hairline bg-white">
            <img src={src} alt={alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </figure>)}
      </div>
      <CompanyTable rows={company} />
      <p className="mt-9 text-xl leading-relaxed text-gold">
        Current range: matte-black premium platinum-cure silicone air fryer liners in round and square shapes, with clear size guidance so the liner you order is the liner that fits. Orders are placed on this website or Amazon and confirmed on WhatsApp after UPI payment.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="/products" className="btn btn-gold">Shop liners <ArrowRight size={15} /></a>
        <a href={wa('Hi Morphera Home, I have a question about the silicone air fryer liner.')} target="_blank" rel="noreferrer" className="btn btn-line"><MessageCircle size={15} /> WhatsApp us</a>
      </div>
    </section></>
}
function Contact() {
  return <><Head t="Contact" s="Orders and questions are handled on WhatsApp — no call option." />
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-8 lg:py-20">
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        <figure className="img-zoom overflow-hidden rounded-[12px] bg-white"><img src="/img/board/round-food-crop.webp" alt="Morphera round liner with cooked food" className="aspect-[16/9] w-full object-cover" loading="lazy" /></figure>
        <figure className="img-zoom overflow-hidden rounded-[12px] bg-white"><img src="/img/board/square-food-crop.webp" alt="Morphera square liner with cooked food" className="aspect-[16/9] w-full object-cover" loading="lazy" /></figure>
      </div>
      <CompanyTable rows={company.slice(1, 7)} />
      <div className="mt-10 flex flex-wrap gap-3">
        <a href={wa('Hi Morphera Home, I have a question about the silicone air fryer liner.')} target="_blank" rel="noreferrer" className="btn btn-gold"><MessageCircle size={15} /> WhatsApp us</a>
        <a href="/checkout" className="btn btn-line">Buy now</a>
      </div>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gold">For a faster answer, include your air fryer model, basket shape and inside measurements in your first message.</p>
    </section></>
}
function Footer({ path = '' }: { path?: string }) {
  return <footer className="border-t hairline bg-milk">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
      <div><Logo footer />
        <p className="mt-6 max-w-sm text-lg leading-relaxed text-gold">Premium platinum-cure silicone air fryer liners. Round Ø 220 mm and square 22 × 23 cm.</p></div>
      <div><p className="eyebrow text-goldbright">Company</p>
        <p className="mt-5 leading-loose text-gold">Morphera Home<br />New Hafeezpet, Miyapur, Hyderabad<br />support.morpherahome@gmail.com<br />WhatsApp +91 90598 78774<br />@morphera.home</p></div>
      <div><p className="eyebrow text-goldbright">Shop</p>
        {[...nav, ['Contact', '/contact'], ['Checkout', '/checkout']].map(([l, h]) =>
          <a key={h} href={h} className="mt-3 block text-lg text-gold hover:underline hover:underline-offset-4">{l}</a>)}</div>
    </div>
    <div className="border-t hairline py-6 text-center text-sm font-medium text-gold">© 2026 Morphera Home · Website by StaffArc</div>
    {path !== '/checkout' && <div className="fixed right-3 bottom-3 z-50 sm:hidden">
      <a href="/checkout" className="btn btn-gold !min-h-11 !px-5 shadow-2xl"><ShoppingCart size={16} /> Buy now</a>
    </div>}
  </footer>
}
export default function App() {
  const path = location.pathname.replace(/\/$/, '') || '/'
  const product = products.find(p => path === `/products/${p.slug}`)
  useEffect(() => { document.title = product ? `${product.name} ${product.size} — Morphera Home` : 'Morphera Home — Silicone Air Fryer Liners' }, [product])
  return <div className={`min-h-screen bg-cream sm:pb-0 ${path === '/checkout' ? '' : 'pb-[64px]'}`}>
    <Header path={path} />
    <main>
      {path === '/' && <Home />}
      {path === '/products' && <ProductsPage />}
      {product && <ProductPage p={product} />}
      {path === '/checkout' && <Checkout />}
      {path === '/how-to-use' && <How />}
      {path === '/about' && <About />}
      {path === '/contact' && <Contact />}
      {!['/', '/products', '/checkout', '/how-to-use', '/about', '/contact'].includes(path) && !product &&
        <section className="px-4 py-24 text-center">
          <h1 className="font-serif text-6xl text-gold">Page not found</h1>
          <a href="/products" className="btn btn-gold mt-8">Shop liners</a>
        </section>}
    </main>
    <Footer path={path} />
  </div>
}
