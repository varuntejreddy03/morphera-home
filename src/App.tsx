import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import QRCode from 'qrcode'
import { ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronLeft, ChevronRight, Droplets, Feather, Flame, Leaf, Menu, MessageCircle, Recycle, Ruler, ShieldCheck, ShoppingCart, UtensilsCrossed, WashingMachine, X } from 'lucide-react'
import { CONFIG, upiReady } from './config'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const wa = (m: string) => `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(m)}`
type P = { slug: string; name: string; shape: string; size: string; fit: string; price: number | null; img: string; food: string; gallery: string[]; desc: string; oneLiner: string }
const products: P[] = [
  { slug: 'round-liner', name: 'Round Liner', shape: 'Round basket', size: 'Ø 220 mm', fit: 'Fits 5L+ air fryers', price: CONFIG.PRICE_ROUND, img: '/img/v15/round-folded-white.webp', food: '/img/v15/round-wings.webp', gallery: ['/img/v15/round-folded-white.webp', '/img/round-single.webp', '/img/v15/round-basket.webp', '/img/v15/round-wings.webp', '/img/v15/round-hand.webp', '/img/v15/closeup-white.webp', '/img/v15/pair-hand.webp', '/img/v15/pair-taupe.webp'], desc: 'For round baskets. 60 mm deep, side handles, raised ribbed base.', oneLiner: 'Round Ø 220 mm liner for 5L+ baskets — cook crisp, lift clean.' },
  { slug: 'square-liner', name: 'Square Liner', shape: 'Square basket', size: '22 × 23 cm', fit: 'Fits 5.5L+ air fryers', price: CONFIG.PRICE_SQUARE, img: '/img/v15/square-folded-white.webp', food: '/img/v15/square-fries.webp', gallery: ['/img/v15/square-folded-white.webp', '/img/square-size-clean.webp', '/img/v15/square-basket.webp', '/img/v15/square-fries.webp', '/img/v15/square-mug.webp', '/img/v15/closeup-white.webp', '/img/v15/pair-hand.webp', '/img/v15/pair-taupe.webp'], desc: 'For square baskets. 19 × 19 cm base, 60 mm deep, side handles.', oneLiner: 'Square 22 × 23 cm liner for 5.5L+ baskets — more room, less cleanup.' },
]
const priceText = (p: P) => p.price ? `₹${p.price}/-` : 'Price confirmed on WhatsApp'
const inr = (n:number) => `₹${n.toLocaleString('en-IN')}/-`

function useInView<T extends HTMLElement>(threshold = .12) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('in'); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }), { threshold, rootMargin: '0px 0px 8% 0px' })
    io.observe(el)
    const t = setTimeout(() => el.classList.add('in'), 3000)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [threshold])
  return ref
}
function Reveal({ children, className = '', variant = 'up', delay = 0 }: { children: ReactNode; className?: string; variant?: 'up'|'left'|'right'|'scale'|'clip'; delay?: number }) {
  const ref = useInView<HTMLDivElement>()
  return <div ref={ref} style={{ '--d': `${delay}ms` } as React.CSSProperties} className={`reveal reveal-${variant} ${className}`}>{children}</div>
}
/* Letter-by-letter heading. Original text stays the accessible name;
   letters are decorative spans. Visible by default if JS/observer fails. */
function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useInView<HTMLSpanElement>(.35)
  let n = 0
  return <span ref={ref} className="letters" role="text" aria-label={text}>
    {text.split(' ').map((word, wi) => <span key={wi} className="letter-word" aria-hidden="true">
      {[...word].map((ch, ci) => <span key={ci} className="letter" style={{ '--i': n++, '--d': `${delay}ms` } as React.CSSProperties}>{ch}</span>)}
      {wi < text.split(' ').length - 1 ? '\u00A0' : ''}
    </span>)}
  </span>
}
function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useInView<HTMLSpanElement>(.3)
  return <span ref={ref} className="words" role="text" aria-label={text}>
    {text.split(' ').map((word, i) => <span key={i} className="word" aria-hidden="true" style={{ '--i': i, '--d': `${delay}ms` } as React.CSSProperties}>{word}{i < text.split(' ').length - 1 ? '\u00A0' : ''}</span>)}
  </span>
}
function Marquee() {
  const row = 'Cook crisp \u00B7 Lift clean \u00B7 220\u00B0C \u00B7 BPA free \u00B7 Dishwasher safe \u00B7 '
  return <div className="marquee" aria-hidden="true"><div className="marquee-track">
    <span>{row.repeat(3)}</span><span>{row.repeat(3)}</span>
  </div></div>
}

function Logo({ footer = false }: { footer?: boolean }) {
  return <a href="/" className="brand-logo group flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label="Morphera Home TM">
    <span className="brand-mark"><img src="/img/logo-mark-gold.png" alt="" className={footer ? 'h-12 w-auto object-contain' : 'h-9 w-auto object-contain sm:h-11'} /></span>
    <span className="leading-none">
      <span className={`brand-word block font-serif ${footer ? 'text-[30px]' : 'text-[19px] sm:text-[26px]'}`}>MORPHERA HOME<sup className="brand-tm">TM</sup></span>
      <span className="brand-sub mt-1 block">Premium Home &amp; Kitchen Essentials</span>
    </span>
  </a>
}
const nav = [['Round', '/products/round-liner'], ['Square', '/products/square-liner'], ['Care', '/how-to-use'], ['Company', '/about']]
function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])
  const linkCls = (h: string) => `nav-pill ${path === h ? 'nav-pill-active' : ''}`
  return <>
    <div className="announce-bar" aria-hidden="true">
      <span className="hidden sm:inline">Premium Platinum-Cure Silicone</span><i className="hidden sm:inline">◆</i><span>Heat Resistant 220°C</span><i>◆</i><span>BPA Free</span><i className="hidden md:inline">◆</i><span className="hidden md:inline">Dishwasher Safe</span>
    </div>
    <header className={`site-header sticky top-0 z-50 ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="nav-shell mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
        <Logo />
        <nav className="nav-track hidden items-center lg:flex" aria-label="Primary">
          {nav.map(([l, h]) => <a key={h} href={h} aria-current={path === h ? 'page' : undefined} className={linkCls(h)}>{l}</a>)}
          <a href="/contact" aria-current={path === '/contact' ? 'page' : undefined} className={linkCls('/contact')}>Contact</a>
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a href="/checkout" className="nav-buy"><span className="nav-buy-icon"><ShoppingCart size={15} /></span><span className="hidden min-[480px]:inline">Buy now</span><span className="min-[480px]:hidden">Buy</span></a>
          <button onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="nav-menu-btn lg:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && <nav className="mobile-nav lg:hidden" aria-label="Mobile">
        {[...nav, ['Contact', '/contact']].map(([l, h], i) => <a key={h} href={h} aria-current={path === h ? 'page' : undefined} className={`mobile-nav-link ${path === h ? 'is-active' : ''}`}>
          <span className="mobile-nav-num">0{i + 1}</span><span className="font-serif">{l}</span><ArrowRight size={18} className="ml-auto opacity-60" />
        </a>)}
        <a href="/checkout" className="btn btn-gold mt-5 w-full !min-h-12 text-base"><ShoppingCart size={17} /> Buy now</a>
        <p className="mobile-nav-note">Order on WhatsApp after payment · Also on Amazon</p>
      </nav>}
    </header>
  </>
}

function AmazonButtons({ className = '' }: { className?: string }) {
  return <>
    <a href={CONFIG.AMAZON_ROUND_URL} target="_blank" rel="noreferrer" className={`btn btn-line ${className}`}>Round on Amazon <ArrowUpRight size={14} /></a>
    <a href={CONFIG.AMAZON_SQUARE_URL} target="_blank" rel="noreferrer" className={`btn btn-line ${className}`}>Square on Amazon <ArrowUpRight size={14} /></a>
  </>
}
function BuyButtons({ p, compact = false }: { p: P; compact?: boolean }) {
  return <div>
    <div className="flex flex-wrap gap-2 sm:gap-3">
      <a href={`/checkout?product=${p.slug}`} className="btn btn-gold">Buy now · {priceText(p)} <ArrowRight size={15} /></a>
      <AmazonButtons />
    </div>
    <p className="mt-2 text-[13px] leading-relaxed text-gold/80">On Amazon: use “Round on Amazon” for the round liner and “Square on Amazon” for the square liner.</p>
  </div>
}

function ProductPanel({ p }: { p: P; flip?: boolean }) {
  return <Reveal className="h-full"><article className="flex h-full flex-col bg-milk p-6 sm:p-9">
    <a href={`/products/${p.slug}`} className="img-zoom block overflow-hidden rounded-[12px] bg-[#eadfc9]">
      <img src={p.img} alt={`${p.name} silicone air fryer liner`} className="parallax-soft aspect-[4/3] w-full object-contain p-5 sm:p-8" loading="lazy" />
    </a>
    <p className="eyebrow mt-8 text-goldbright">{p.shape}</p>
    <h3 className="mt-3 font-serif text-[34px] leading-tight tracking-[.03em] text-gold"><Letters text={p.name} /></h3>
    <p className="mt-2 text-[15px] leading-relaxed text-gold">{p.size} · 60 mm deep · {p.fit.toLowerCase()} · heat resistant up to 220°C.</p>
    <p className="mt-3 text-[15px] leading-relaxed text-gold">{p.desc}</p>
    <div className="mt-6 grid grid-cols-3 gap-2" aria-label={`${p.name} more photos`}>
      {p.gallery.slice(1, 4).map((g, i) => <a key={g} href={`/products/${p.slug}`} className="img-zoom overflow-hidden rounded-[8px] bg-[#eadfc9]">
        <img src={g} alt={`${p.name} view ${i + 2}`} className="aspect-[4/3] w-full object-contain p-2" loading="lazy" /></a>)}
    </div>
    <p className="mt-5 font-serif text-[30px] leading-none text-gold">Price: {priceText(p)}</p><p className="mt-2 text-[15px] text-gold">{p.oneLiner}</p>
    <div className="mt-auto pt-7"><BuyButtons p={p} compact /></div>
    <a href={`/products/${p.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-normal text-gold underline decoration-goldbright underline-offset-6">All photos &amp; details <ArrowRight size={15} /></a>
  </article></Reveal>
}

const features = [
  [BadgeCheck, 'LFGB certified', 'Premium LFGB silicone, as stated by Morphera Home'],
  [ShieldCheck, '100% food-grade', 'Premium platinum-cure silicone'],
  [Flame, 'Up to 220°C', 'Heat resistant for daily cooking'],
  [Leaf, 'BPA free', 'Made for food contact'],
  [Recycle, 'Reusable', 'Wash, dry, fold, use again'],
  [WashingMachine, 'Dishwasher safe', 'No scrubbing the basket'],
  [UtensilsCrossed, 'Protects basket', 'Drips stay in the liner'],
  [Feather, 'Sturdy, lightweight', 'Space-saving design that folds for storage'],
  [Droplets, 'Easy clean', 'Rinse, wash or dishwasher — then dry and fold'],
] as const

function SizeFinder() {
  const [shape, setShape] = useState<'round' | 'square'>('round')
  const [capacity, setCapacity] = useState('5')
  const [width, setWidth] = useState('')
  const [depth, setDepth] = useState('')
  const p = products[shape === 'round' ? 0 : 1]
  const w = parseFloat(width), d = parseFloat(depth), cap = parseFloat(capacity)
  const minWidth = shape === 'round' ? 225 : 235
  const minCapacity = shape === 'round' ? 5 : 5.5
  const checked = width !== '' || depth !== ''
  const fits = (!width || w >= minWidth) && (!depth || d >= 65) && cap >= minCapacity
  const input = 'mt-1.5 w-full rounded-[4px] border hairline bg-cream px-3 py-3 text-base text-gold outline-none focus:border-goldbright'
  return <div className="rounded-[6px] border hairline bg-milk p-5 sm:p-10">
    <p className="eyebrow text-goldbright">Compatibility checker</p>
    <h3 className="mt-3 font-serif text-[34px] leading-tight text-gold">Will it fit your air fryer?</h3>
    <div className="mt-6 grid grid-cols-2 gap-3" role="tablist" aria-label="Basket shape">
      {(['round', 'square'] as const).map(s => <button key={s} role="tab" aria-selected={shape === s} onClick={() => setShape(s)} className={`min-h-11 rounded-[4px] px-3 text-sm border-[1.5px] px-4 font-bold capitalize transition ${shape === s ? 'border-goldbg bg-goldbg text-black' : 'hairline text-gold hover:border-goldbright'}`}>{s} basket</button>)}
    </div>
    <div className="mt-5 grid gap-4 sm:grid-cols-3">
      <label className="font-bold text-gold">Capacity
        <select className={input} value={capacity} onChange={e=>setCapacity(e.target.value)}>
          {['3.5','4','4.5','5','5.5','6','6.5','7','8+'].map(x=><option key={x} value={x}>{x} L</option>)}
        </select></label>
      <label className="font-bold text-gold">Inside width (mm)
        <input className={input} inputMode="numeric" placeholder={shape==='round'?'e.g. 235':'e.g. 245'} value={width} onChange={e=>setWidth(e.target.value.replace(/[^0-9.]/g,''))} /></label>
      <label className="font-bold text-gold">Inside depth (mm)
        <input className={input} inputMode="numeric" placeholder="e.g. 90" value={depth} onChange={e=>setDepth(e.target.value.replace(/[^0-9.]/g,''))} /></label>
    </div>
    <div key={shape} className="swap-in mt-7 flex items-center gap-5">
      <img src={p.img} alt={p.name} className="h-24 w-28 shrink-0 rounded-[12px] bg-[#eadfc9] object-contain p-2" />
      <div><p className="font-serif text-3xl text-gold">{p.name} · {p.size}</p>
      <p className="mt-1 text-lg text-gold">{p.fit}. Measure the inside of your basket and leave a little space for hot air.</p></div>
    </div>
    <p role="status" className="mt-6 rounded-[8px] bg-goldbg p-4 font-medium text-black">
      {checked || cap < minCapacity
        ? fits ? `Likely fit: choose the ${p.name}. Keep a small gap around it for hot-air circulation and confirm measurements on WhatsApp if unsure.`
          : `Check before ordering: the ${p.name} needs ${shape==='round'?'about 225 mm inside width':'about 235 mm inside width'}, at least 65 mm usable depth and ${minCapacity}L+ capacity. Send your model and measurements on WhatsApp.`
        : `Recommended: ${p.name} for ${shape} baskets (${p.fit.toLowerCase()}). Add inside measurements for a closer check.`}
    </p>
    <div className="mt-7"><BuyButtons p={p} compact /></div>
  </div>
}

const homeGallery: [string, string, string][] = [
  ['/img/v15/round-wings.webp', 'Round liner, loaded', 'Wings sit above the drips on the raised ribbed base.'],
  ['/img/v15/square-fries.webp', 'Square liner, loaded', 'More corner room for family-size batches.'],
  ['/img/v15/square-basket.webp', 'In the square basket', 'Handles stay reachable for a controlled lift.'],
  ['/img/v15/round-basket.webp', 'In the round basket', 'A 60 mm wall keeps the batch contained.'],
  ['/img/v15/pair-hand.webp', 'Two shapes, one hand', 'Round Ø 220 mm and square 22 × 23 cm.'],
  ['/img/v15/square-mug.webp', 'Scale at a glance', 'Check your basket inside measurements before ordering.'],
]
function ImageGallery({ compact = false }: { compact?: boolean }) {
  const items = compact ? homeGallery.slice(0, 3) : homeGallery
  return <section className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-24">
    <Reveal><div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className="eyebrow text-goldbright">See it up close</p>
        <h2 className="mt-4 font-serif text-[38px] leading-tight text-gold sm:text-5xl"><Letters text="In the basket, on the table" /></h2></div>
      <a href="/products" className="btn btn-line">View products <ArrowRight size={15} /></a>
    </div></Reveal>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([src, title, caption], i) => <Reveal key={src} variant="clip" delay={i * 90} className={i === 0 && !compact ? 'sm:col-span-2 lg:col-span-1' : ''}>
        <figure className="img-zoom group overflow-hidden rounded-[12px] border hairline bg-[#eadfc9]">
          <img src={src} alt={title} className="parallax-img aspect-[4/3] w-full object-contain p-3" loading="lazy" />
          <figcaption className="bg-milk px-5 py-4">
            <strong className="font-serif text-[21px] font-normal text-gold">{title}</strong>
            <span className="mt-1 block text-sm leading-relaxed text-gold">{caption}</span>
          </figcaption>
        </figure></Reveal>)}
    </div>
  </section>
}

function Measurements() {
  const cards = [
    { p: products[0], photo: '/img/round-single.webp', photoAlt: 'Round liner measurement photo, diameter 220 millimetres', badges: ['Ø 220 mm across', '60 mm deep', 'Fits 5L+'], title: 'Round measurements', dims: [['Diameter', 'Ø 220 mm'], ['Depth', '60 mm'], ['Fits', '5L+ round baskets']], shape: <svg viewBox="0 0 260 190" role="img" aria-label="Round liner diameter 220 millimetres and depth 60 millimetres" className="mx-auto w-full max-w-[300px]"><circle cx="130" cy="82" r="62" fill="#171310"/><circle cx="130" cy="82" r="46" fill="none" stroke="#d9a92f" strokeWidth="3" strokeDasharray="5 6"/><path d="M68 82h124" stroke="#f6d878" strokeWidth="2"/><path d="M68 76v12M192 76v12" stroke="#f6d878" strokeWidth="2"/><text x="130" y="76" textAnchor="middle" fill="#fff7df" fontSize="17" fontWeight="700">Ø 220 mm</text><path d="M218 35v94" stroke="#9a6a06" strokeWidth="2"/><path d="M211 35h14M211 129h14" stroke="#9a6a06" strokeWidth="2"/><text x="232" y="86" fill="#6e4c07" fontSize="15" fontWeight="700" transform="rotate(90 232 86)">60 mm deep</text></svg> },
    { p: products[1], photo: '/img/square-size-clean.webp', photoAlt: 'Square liner measurement photo, 22 by 23 centimetres with 19 by 19 centimetre base', badges: ['22 × 23 cm top', 'Base 19 × 19 cm', '60 mm deep · Fits 5.5L+'], title: 'Square measurements', dims: [['Top size', '22 × 23 cm'], ['Base', '19 × 19 cm'], ['Depth', '60 mm'], ['Fits', '5.5L+ square baskets']], shape: <svg viewBox="0 0 260 190" role="img" aria-label="Square liner 22 by 23 centimetres, 19 by 19 centimetre base and 60 millimetres deep" className="mx-auto w-full max-w-[300px]"><rect x="58" y="28" width="144" height="118" rx="24" fill="#171310"/><rect x="82" y="48" width="96" height="78" rx="16" fill="none" stroke="#d9a92f" strokeWidth="3" strokeDasharray="5 6"/><path d="M58 162h144" stroke="#9a6a06" strokeWidth="2"/><path d="M58 155v14M202 155v14" stroke="#9a6a06" strokeWidth="2"/><text x="130" y="185" textAnchor="middle" fill="#6e4c07" fontSize="16" fontWeight="700">22 × 23 cm</text><text x="130" y="91" textAnchor="middle" fill="#fff7df" fontSize="15" fontWeight="700">Base 19 × 19 cm</text><path d="M224 28v118" stroke="#9a6a06" strokeWidth="2"/><text x="240" y="91" fill="#6e4c07" fontSize="15" fontWeight="700" transform="rotate(90 240 91)">60 mm deep</text></svg> },
  ]
  return <section id="measurements" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-20 sm:px-10 lg:py-24">
    <Reveal><div className="text-center"><p className="eyebrow text-goldbright">Measurements — both sizes</p>
      <h2 className="mt-4 font-serif text-[44px] leading-tight text-gold sm:text-6xl"><Letters text="Check the fit." /></h2>
      <p className="mx-auto mt-5 max-w-[56ch] text-lg leading-relaxed text-gold">Measure the inside of your basket, not the outside. Leave a little space around the liner for hot air to circulate.</p></div></Reveal>
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {cards.map(({p,photo,photoAlt,badges,title,dims,shape}) => <Reveal key={p.slug}><article className="h-full overflow-hidden rounded-[20px] border-2 border-goldbright/60 bg-milk shadow-[0_24px_60px_rgba(90,64,20,.16)]">
        <figure className="relative bg-white">
          <img src={photo} alt={photoAlt} className="aspect-[4/3] w-full object-contain p-3 sm:p-5" loading="lazy" />
          <figcaption className="absolute inset-x-3 bottom-3 flex flex-wrap gap-2">
            {badges.map(b => <span key={b} className="rounded-full bg-black px-3.5 py-1.5 text-[13px] font-bold text-goldbg shadow-lg sm:text-sm">{b}</span>)}
          </figcaption>
        </figure>
        <div className="flex items-center justify-center bg-cream px-5 py-2">{shape}</div>
        <div className="p-6 sm:p-8"><h3 className="font-serif text-[32px] text-gold">{title}</h3>
          <dl className="mt-5 divide-y divide-[rgba(122,96,58,.28)] border-y hairline">{dims.map(([k,v]) => <div key={k} className="flex items-baseline justify-between gap-5 py-3"><dt className="text-[12px] font-bold uppercase tracking-[.16em] text-goldbright">{k}</dt><dd className="text-right text-lg font-bold text-gold">{v}</dd></div>)}</dl>
          <p className="mt-5 font-serif text-[26px] text-gold">Price: {priceText(p)}</p>
        </div>
      </article></Reveal>)}
    </div>
  </section>
}

function Chapter({id,eyebrow,title,copy,img,alt,children,flip=false}:{id:string;eyebrow:string;title:string;copy:string;img:string;alt:string;children?:ReactNode;flip?:boolean}){
 return <section id={id} className="mx-auto max-w-7xl scroll-mt-32 px-5 py-20 sm:px-10 lg:py-32">
  <Reveal variant={flip ? 'right' : 'left'}><div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${flip?'lg:[&>*:first-child]:order-2':''}`}>
   <div><p className="eyebrow text-goldbright">{eyebrow}</p>
    <h2 className="mt-5 font-serif text-[44px] leading-[1.05] text-gold sm:text-6xl lg:text-[72px]"><Letters text={title} /></h2>
    <p className="mt-6 max-w-[48ch] text-xl leading-relaxed text-gold"><Words text={copy} delay={250} /></p>{children}</div>
   <figure className="img-zoom overflow-hidden rounded-[24px] bg-[#eadfc9]">
    <img src={img} alt={alt} className="parallax-img aspect-[4/3] w-full object-contain p-3" loading="lazy"/></figure>
  </div></Reveal></section>
}
function Home(){
 return <>
  <section id="overview" className="hero-stage relative scroll-mt-32 overflow-hidden px-5 pt-16 text-center sm:px-10 lg:pt-24">
   <div className="hero-glow hero-glow-left" aria-hidden="true" />
   <div className="hero-glow hero-glow-right" aria-hidden="true" />
   <div className="hero-ring" aria-hidden="true" />
   <div className="hero-copy relative z-10 mx-auto max-w-5xl">
    <p className="eyebrow hero-eyebrow text-goldbright">Morphera Home™ Silicone Liner</p>
    <h1 className="hero-title mt-5 font-serif text-[52px] leading-[1.02] text-gold sm:text-7xl lg:text-[96px]"><Letters text="Cook crisp." delay={90} /><br/><Letters text="Lift clean." delay={430} /></h1>
    <div className="hero-rule" aria-hidden="true"><i /></div>
    <p className="hero-sub mx-auto mt-6 max-w-[54ch] text-xl leading-relaxed text-gold"><Words text="Elevate your cooking. Simplify your cleanup. Engineered matte-black silicone liners for cleaner, crisper everyday cooking." delay={760} /></p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
     <a href="#buy" className="btn btn-gold hero-action" style={{ '--i': 0 } as React.CSSProperties}>Buy now <ArrowRight size={15}/></a>
     <a href="#sizes" className="btn btn-line hero-action" style={{ '--i': 1 } as React.CSSProperties}>Find your size</a>
    </div>
   </div>
   <figure className="hero-figure relative z-10 mx-auto mt-14 max-w-6xl overflow-hidden rounded-[24px] bg-[#eadfc9]">
    <img src="/img/v15/pair-taupe.webp" alt="Morphera Home round and square silicone air fryer liners" className="hero-product aspect-[16/10] w-full object-contain object-center p-3 sm:aspect-[16/8] sm:p-6"/>
    <span className="hero-sheen" aria-hidden="true" />
   </figure>
   <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-3 divide-x divide-[rgba(122,96,58,.34)] border-y hairline py-6">
    {[['Ø 220 mm','Round · 5L+'],['22 × 23 cm','Square · 5.5L+'],['220°C','Heat resistant']].map(([a,b],i)=>
     <div key={a} className="spec-in px-2" style={{ '--i': i } as React.CSSProperties}><dt className="font-serif text-[15px] whitespace-nowrap min-[375px]:text-[19px] text-gold sm:text-[30px]">{a}</dt><dd className="mt-1 text-[8px] font-semibold whitespace-nowrap uppercase tracking-[.06em] min-[375px]:text-[10px] min-[375px]:tracking-[.12em] text-goldbright sm:text-[11px]">{b}</dd></div>)}
   </dl>
  </section>
  <Marquee />

  <section id="products" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-20 sm:px-10 lg:py-24">
   <Reveal><div className="text-center"><p className="eyebrow text-goldbright">Products</p>
    <h2 className="mt-4 font-serif text-[44px] leading-tight text-gold sm:text-6xl"><Letters text="Two shapes." /><br/><Letters text="Your basket decides." delay={300} /></h2>
    <p className="mx-auto mt-5 max-w-[52ch] text-lg leading-relaxed text-gold">Round for round baskets, square for square baskets. Same 60 mm depth, handles and ribbed base.</p></div></Reveal>
   <div className="mt-14 grid gap-px border hairline bg-[rgba(122,96,58,.34)] md:grid-cols-2">
    <ProductPanel p={products[0]}/><ProductPanel p={products[1]}/>
   </div>
  </section>

  <Measurements />
  <section className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
   <Reveal><p className="eyebrow text-center text-goldbright">Why Morphera Home</p>
    <h2 className="mt-4 text-center font-serif text-[40px] text-gold sm:text-5xl"><Letters text="Eight reasons it stays in the basket" /></h2></Reveal>
   <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
    {features.map(([Icon,t,d],i)=><Reveal key={t} delay={i*80}><div className="border-t hairline pt-6">
     <Icon size={24} className="icon-pop text-goldbright" strokeWidth={1.5}/>
     <h3 className="mt-4 font-serif text-[24px] text-gold">{t}</h3><p className="mt-1.5 leading-relaxed text-gold">{d}</p>
    </div></Reveal>)}
   </div>
  </section>

  <Chapter id="design" eyebrow="Design" title="Shaped for the basket." copy="A 60 mm wall. Side handles. A raised ribbed base that lifts food above the drips. Nothing decorative. Everything earns its place."
   img="/img/v15/closeup-white.webp" alt="Close-up of Morphera Home liner handles and depth">
   <ul className="mt-8 space-y-3 text-lg text-gold">
    {['Side handles for a controlled lift','Ribbed base keeps food above drips','Flexible walls fold for storage','Engineered thickness: 2.5 mm walls · 5 mm handles · 6 mm ridges'].map(x=><li key={x} className="flex gap-3"><Check className="mt-1 shrink-0 text-goldbright" size={19}/>{x}</li>)}
   </ul>
  </Chapter>

  <section className="px-5 sm:px-10"><figure className="img-zoom relative mx-auto max-w-7xl overflow-hidden rounded-[24px]">
   <img src="/img/v15/round-wings.webp" alt="Food cooking in Morphera Home round liner" className="parallax-img aspect-[4/3] w-full object-contain sm:aspect-[16/7]" loading="lazy"/>
   <figcaption className="float-caption absolute bottom-5 left-5 rounded-[12px] bg-goldbg px-5 py-3 font-serif text-[22px] text-black sm:bottom-8 sm:left-8">Dinner in. Drips contained.</figcaption>
  </figure></section>

  <Chapter id="cook" flip eyebrow="Cook" title="Heat, handled." copy="100% food-grade, BPA-free platinum-cure silicone, heat resistant up to 220°C. Cook the way you already cook. The liner takes the mess."
   img="/img/v15/square-fries.webp" alt="Food cooking in Morphera Home square liner">
   <div className="mt-8 grid grid-cols-2 gap-4">
    {[['220°C','Heat resistant'],['BPA free','Food contact'],['60 mm','Deep wall'],['Reusable','Wash and repeat']].map(([a,b])=>
     <div key={a} className="border-t hairline pt-4"><p className="font-serif text-[30px] text-gold">{a}</p><p className="text-sm font-semibold uppercase tracking-[.12em] text-goldbright">{b}</p></div>)}
   </div>
  </Chapter>

  <Chapter id="clean" eyebrow="How to use" title="The basket stays clean." copy="Lift the batch out by the handles. Wash the liner with soap and water, or put it in the dishwasher. Dry it. Fold it into a drawer."
   img="/img/v15/round-hand.webp" alt="Morphera Home liners folded for storage">
   <ol className="mt-8 space-y-4">
    {[['Place','Flat in the basket, a little space around it.'],['Cook','As usual, up to 220°C.'],['Lift & wash','Handles out. Liner washed. Basket untouched.']].map(([t,d],i)=>
     <li key={t} className="flex gap-5 border-t hairline pt-4"><span className="font-serif text-[28px] leading-none text-goldbright">{i+1}</span><span className="text-lg text-gold"><strong className="font-serif text-[22px] font-normal">{t}. </strong>{d}</span></li>)}
   </ol>
  </Chapter>

  <section id="sizes" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-20 sm:px-10 lg:py-24">
   <Reveal><div className="text-center"><p className="eyebrow text-goldbright">Sizes</p>
    <h2 className="mt-4 font-serif text-[44px] leading-tight text-gold sm:text-6xl"><Letters text="Measure once." /><br/><Letters text="Fit right." delay={300} /></h2>
    <p className="mx-auto mt-5 max-w-[52ch] text-lg leading-relaxed text-gold">Check your basket size before ordering, and leave a little space around the liner for hot air.</p></div></Reveal>
   <Reveal className="mx-auto mt-12 max-w-3xl"><SizeFinder/></Reveal>
  </section>

  <section id="specs" className="border-y hairline bg-milk">
   <div className="mx-auto max-w-6xl scroll-mt-32 px-5 py-20 sm:px-10 lg:py-28">
    <Reveal><p className="eyebrow text-center text-goldbright">Tech specs</p>
     <h2 className="mt-4 text-center font-serif text-[44px] text-gold sm:text-6xl"><Letters text="Compare the two." /></h2></Reveal>
    <div className="mt-14 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[17px] text-gold">
     <thead><tr className="border-b hairline"><th className="py-4 pr-4 font-semibold text-goldbright"></th>
      <th className="py-4 pr-4 font-serif text-[26px] font-normal">Round Liner</th>
      <th className="py-4 font-serif text-[26px] font-normal">Square Liner</th></tr></thead>
     <tbody>
      {[['Size','Ø 220 mm','22 × 23 cm'],['Base','Ø 220 mm','19 × 19 cm'],['Depth','60 mm','60 mm'],['Fits','5L+ air fryers','5.5L+ air fryers'],['Material','LFGB platinum-cure silicone','LFGB platinum-cure silicone'],['Design','Sturdy, lightweight, space-saving','Sturdy, lightweight, space-saving'],['Engineering','2.5 mm walls · 5 mm handles · 6 mm ridges','2.5 mm walls · 5 mm handles · 6 mm ridges'],['Heat','Up to 220°C','Up to 220°C'],['Care','Dishwasher safe','Dishwasher safe'],['Price',priceText(products[0]),priceText(products[1])]].map(([k,a,b])=>
       <tr key={k} className="border-b hairline"><th className="py-4 pr-4 text-[12px] font-bold uppercase tracking-[.16em] text-goldbright">{k}</th><td className="py-4 pr-4">{a}</td><td className="py-4">{b}</td></tr>)}
     </tbody></table></div>
    <p className="mt-8 rounded-[12px] bg-goldbg p-5 text-black"><strong className="font-serif text-xl">Check dimensions before purchasing.</strong> Measure the inside of your basket and leave a little space for hot air.</p>
   </div>
  </section>

  <section aria-label="Product gallery" className="py-10">
   <div className="mx-auto max-w-7xl px-5 sm:px-10"><p className="eyebrow text-goldbright">Gallery</p>
    <h2 className="mt-4 font-serif text-[40px] text-gold sm:text-5xl"><Letters text="Every side. Up close." /></h2></div>
   <div className="mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:px-10">
    {homeGallery.map(([src,title,caption],i)=><Reveal key={src} variant="clip" delay={i*70} className="shrink-0 snap-center"><figure className="w-[82vw] max-w-[520px] shrink-0 snap-center overflow-hidden rounded-[20px] border hairline bg-[#eadfc9] sm:w-[520px]">
     <img src={src} alt={title} className="aspect-[4/3] w-full object-contain p-3" loading="lazy"/>
     <figcaption className="bg-milk px-5 py-4"><strong className="font-serif text-[22px] font-normal text-gold">{title}</strong>
      <span className="mt-1 block text-sm leading-relaxed text-gold">{caption}</span></figcaption></figure></Reveal>)}
   </div>
  </section>

  <section id="faq" className="mx-auto max-w-4xl scroll-mt-32 px-5 py-20 sm:px-10 lg:py-24">
   <Reveal><p className="eyebrow text-center text-goldbright">FAQ</p>
    <h2 className="mt-4 text-center font-serif text-[44px] text-gold sm:text-6xl"><Letters text="Questions, answered." /></h2></Reveal>
   <div className="mt-12"><Faqs /></div>
  </section>

  <section id="buy" className="mx-auto max-w-5xl scroll-mt-32 px-5 pb-24 text-center sm:px-10">
   <Reveal>
    <img src="/img/v15/pair-taupe.webp" alt="Morphera Home round and square liners" className="mx-auto aspect-[16/8] w-full max-w-3xl rounded-[24px] bg-[#eadfc9] object-contain p-4" loading="lazy"/>
    <h2 className="mt-12 font-serif text-[48px] leading-tight text-gold sm:text-7xl"><Letters text="Yours, in three steps." /></h2>
    <p className="mx-auto mt-5 max-w-[52ch] text-xl leading-relaxed text-gold">Enter delivery details. Pay by UPI QR and enter the UTR number. Submit — your order reaches Morphera Home on WhatsApp for confirmation. Price ₹999/- for each liner. Also available on Amazon.</p>
    <div className="mt-9 flex flex-wrap justify-center gap-3">
     <a href="/checkout" className="btn btn-gold">Buy now <ArrowRight size={15}/></a>
     <AmazonButtons />
    </div>
   </Reveal>
  </section>

  <section id="company" className="border-y hairline bg-milk">
   <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-10 lg:grid-cols-[1.2fr_.8fr] lg:py-20">
    <Reveal><p className="eyebrow text-goldbright">Company</p>
     <h2 className="mt-4 font-serif text-[40px] leading-tight text-gold sm:text-5xl"><Letters text="Morphera Home™, Hyderabad." /></h2>
     <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-gold">Premium home and kitchen essentials, operated by TARAPRIME GLOBAL from New Hafeezpet, Miyapur, Hyderabad. Order on WhatsApp after payment, or buy on Amazon.</p>
     <div className="mt-7 flex flex-wrap gap-3">
      <a href="/about" className="btn btn-line">About the company</a>
      <a href={wa('Hi Morphera Home, I have a question about your liners.')} target="_blank" rel="noreferrer" className="btn btn-gold">WhatsApp us <ArrowUpRight size={14}/></a>
     </div></Reveal>
    <Reveal variant="scale"><figure className="img-zoom overflow-hidden rounded-[24px] bg-[#eadfc9]">
     <img src="/img/v15/pair-hand.webp" alt="Morphera Home liners held in hand" className="aspect-[4/3] w-full object-contain p-3" loading="lazy"/></figure></Reveal>
   </div>
  </section>
 </>
}
const faqs: [string,string][] = [
  ['Which size should I buy?','Round basket: Round Liner Ø 220 mm, fits 5L+. Square basket: Square Liner 22 × 23 cm (19 × 19 cm base), fits 5.5L+. Measure the inside first and use the compatibility checker.'],
  ['What does platinum-cure mean?','Morphera Home describes the liner as premium platinum-cure, LFGB, 100% food-grade silicone. It is BPA free and heat resistant up to 220°C. Use it only within the stated temperature and follow the care and safety guidance.'],
  ['Can I order on Amazon?','Yes — use the “Round on Amazon” button for the round liner and the “Square on Amazon” button for the square liner, linked from the product and buy sections.'],
  ['Will masala or turmeric stain it?','Strong spices and turmeric can leave colour or odour on silicone over time. Wash promptly after cooking, avoid sharp scrubbers, and dry fully. A light colour change does not by itself mean the liner has stopped working; stop using it if it is cut, torn or damaged.'],
  ['Do you take bulk or business orders?','Yes. For bulk, reseller or business enquiries, contact the operator TARAPRIME GLOBAL at taraprimeglobal@gmail.com or WhatsApp Morphera Home with quantity, city and GST details if a GST invoice is needed. Pricing and invoice details are confirmed before payment.'],
  ['How does ordering work?','Buy now: delivery details, UPI QR payment, UTR number, submit to WhatsApp. Morphera Home confirms the order after payment verification.'],
]
function Faqs({items=faqs}:{items?:[string,string][]}) {
  return <div className="text-left">{items.map(([q,a])=>
    <details key={q} className="group border-t hairline last:border-b">
      <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-serif text-[23px] text-gold">{q}<span className="text-[28px] leading-none text-goldbright transition group-open:rotate-45">+</span></summary>
      <p className="pb-7 leading-relaxed text-gold">{a}</p></details>)}</div>
}
function Gallery({ p }: { p: P }) {
  const [i, setI] = useState(0)
  return <div>
    <div className="relative overflow-hidden rounded-[12px] border hairline bg-[#eadfc9]">
      <img key={p.gallery[i]} src={p.gallery[i]} alt={`${p.name} photo ${i + 1} of ${p.gallery.length}`} className="gallery-swap aspect-[4/3] w-full object-contain p-6 sm:p-10" />
      <button aria-label="Previous photo" onClick={() => setI((i - 1 + p.gallery.length) % p.gallery.length)} className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-goldbg text-black transition hover:scale-105"><ChevronLeft /></button>
      <button aria-label="Next photo" onClick={() => setI((i + 1) % p.gallery.length)} className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-goldbg text-black transition hover:scale-105"><ChevronRight /></button>
      <span className="absolute right-4 bottom-4 rounded-full bg-goldbg px-3 py-1 text-[12px] font-bold text-black">{i + 1} / {p.gallery.length}</span>
    </div>
    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
      {p.gallery.map((g, j) => <button key={g} onClick={() => setI(j)} aria-label={`Photo ${j + 1}`} className={`shrink-0 overflow-hidden rounded-[10px] border-2 bg-[#eadfc9] transition ${j === i ? 'border-goldbright' : 'hairline opacity-70 hover:opacity-100'}`}>
        <img src={g} alt="" className="h-16 w-20 object-contain p-1" loading="lazy" /></button>)}
    </div>
  </div>
}

function ProductPage({ p }: { p: P }) {
  const other = products.find(x => x.slug !== p.slug)!
  const specs: [string, string][] = [['Size', p.size], ['Depth', '60 mm'], ['Fit', p.fit], ['Material', 'Premium LFGB platinum-cure silicone'], ['Design', 'Sturdy · lightweight · space-saving, folds for storage'], ['Engineering', '2.5 mm walls · 5 mm handles · 6 mm ridges'], ['Heat resistance', 'Up to 220°C'], ['Colour', 'Matte black'], ['Care', 'Dishwasher safe · BPA free']]
  return <>
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:py-16">
      <p className="text-[12px] font-bold uppercase tracking-[.22em] text-goldbright"><a href="/products" className="underline underline-offset-4">Shop</a> &nbsp;/&nbsp; {p.name}</p>
      <div className="mt-8 grid items-start gap-12 lg:grid-cols-2">
        <Gallery p={p} />
        <div className="lg:sticky lg:top-32">
          <p className="eyebrow text-goldbright">{p.shape} · {p.fit}</p>
          <h1 className="mt-4 font-serif text-[52px] leading-[1.05] tracking-[.02em] text-gold sm:text-6xl"><Letters text={p.name} /></h1>
          <p className="mt-4 font-serif text-[28px] text-goldbright">{p.size} · 60 mm deep</p>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-gold">{p.desc} 100% food-grade, BPA free and reusable — made to protect your air fryer basket.</p>
          <p className="mt-6 font-serif text-[34px] leading-none text-gold">Price: {priceText(p)}</p><p className="mt-3 text-lg text-gold">{p.oneLiner}</p>
          <div className="mt-7"><BuyButtons p={p} /></div>
          <p className="mt-5 flex gap-2.5 leading-relaxed text-gold"><MessageCircle className="mt-0.5 shrink-0 text-goldbright" size={19} />
            Buy now: enter delivery details, pay by UPI QR, enter the UTR number — your order reaches Morphera Home on WhatsApp.</p>
          <dl className="mt-10 divide-y divide-[rgba(122,96,58,.34)] border-y hairline">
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
    <Measurements />
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      <p className="eyebrow text-goldbright">More views</p>
      <h2 className="mt-3 font-serif text-[36px] text-gold"><Letters text={`${p.name} from every side`} /></h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {p.gallery.slice(1).map((g, i) => <Reveal key={g} variant="clip" delay={i*70}><figure className="img-zoom overflow-hidden rounded-[12px] border hairline bg-[#eadfc9]">
          <img src={g} alt={`${p.name} detail view ${i + 2}`} className="parallax-img aspect-[4/3] w-full object-contain p-3" loading="lazy" />
        </figure></Reveal>)}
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
  const [qtys, setQtys] = useState<Record<string, number>>(() => Object.fromEntries(products.map(x => [x.slug, x.slug === initial.slug ? 1 : 0])))
  const [f, setF] = useState({ name: '', phone: '', address: '', cityPin: '' })
  const [utr, setUtr] = useState(''); const [step, setStep] = useState(1); const [qr, setQr] = useState('')
  const [tried, setTried] = useState(false); const [utrTried, setUtrTried] = useState(false)
  const selected = products.filter(x => (qtys[x.slug] || 0) > 0)
  const totalQty = selected.reduce((sum, x) => sum + qtys[x.slug], 0)
  const total = selected.length && selected.every(x => x.price) ? selected.reduce((sum, x) => sum + (x.price! * qtys[x.slug]), 0) : null
  const orderLines = selected.map(x => `${x.name} (${x.size}, ${x.fit}) × ${qtys[x.slug]}${x.price ? ` — ${inr(x.price * qtys[x.slug])}` : ''}`)
  const setQtyFor = (slug: string, next: number) => setQtys(prev => ({ ...prev, [slug]: Math.max(0, Math.min(10, next)) }))
  const toggleProduct = (slug: string) => setQtys(prev => ({ ...prev, [slug]: (prev[slug] || 0) > 0 ? 0 : 1 }))
  const upiLink = useMemo(() => upiReady()
    ? `upi://pay?pa=${encodeURIComponent(CONFIG.UPI_ID)}&pn=${encodeURIComponent(CONFIG.UPI_PAYEE_NAME)}&cu=INR${total ? `&am=${total}` : ''}&tn=${encodeURIComponent('Morphera Home ' + selected.map(x => `${x.name} x${qtys[x.slug]}`).join(', '))}`
    : 'Morphera Home — UPI ID pending. Please confirm payment on WhatsApp.', [qtys, total])
  useEffect(() => { QRCode.toDataURL(upiLink, { width: 520, margin: 2, color: { dark: '#000000', light: '#ffffff' } }).then(setQr).catch(() => setQr('')) }, [upiLink])
  const set = (k: string, v: string) => setF({ ...f, [k]: v })
  const errors: Record<string, string> = {}
  if (!selected.length) errors.selection = 'Select at least one liner — Round, Square, or both'
  if (f.name.trim().length < 3) errors.name = 'Enter your full name'
  if (!/^[6-9]\d{9}$/.test(f.phone.trim())) errors.phone = 'Enter a valid 10-digit mobile number starting 6–9'
  if (f.address.trim().length < 10) errors.address = 'Enter address in one line — house no, street, area'
  if (!/^[A-Za-z][A-Za-z .'-]*\s+\d{6}$/.test(f.cityPin.trim())) errors.cityPin = 'Enter city and 6-digit PIN in one line, e.g. Hyderabad 500049'
  const utrOk = /^[A-Za-z0-9]{12}$/.test(utr.trim())
  const next = () => { setTried(true); if (!Object.keys(errors).length) { setStep(2); scrollTo(0, 0) } }
  const submit = () => {
    setUtrTried(true); if (!utrOk) return
    const msg = `New Morphera Home order\n\nProducts:\n${orderLines.map(line => `- ${line}`).join('\n')}\nTotal quantity: ${totalQty}\n${total ? `Amount paid: ${inr(total)}\n` : ''}UTR number: ${utr.trim()}\n\nName: ${f.name}\nPhone: ${f.phone}\nAddress: ${f.address}\nCity & PIN: ${f.cityPin}\n\nPlease confirm my order.`
    window.open(wa(msg), '_blank'); setStep(3); scrollTo(0, 0)
  }
  const field = (k: string) => `mt-1.5 w-full rounded-[10px] border bg-cream px-4 py-3.5 text-lg text-gold outline-none transition placeholder:text-gold/40 focus:border-goldbright focus:ring-2 focus:ring-goldbg/60 ${tried && errors[k] ? 'border-red-700' : 'hairline'}`
  const label = 'block font-bold text-gold'
  const errText = (k: string) => tried && errors[k]
    ? <span role="alert" className="mt-1.5 block text-sm font-bold text-red-800">{errors[k]}</span> : null
  const steps = ['Your details', 'Pay by UPI QR', 'UTR & submit']
  return <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 lg:py-16">
    <p className="eyebrow text-goldbright">Morphera Home™ · Secure order</p>
    <h1 className="mt-4 font-serif text-[48px] leading-tight text-gold sm:text-6xl"><Letters text="Checkout" /></h1>
    <p className="mt-3 max-w-xl text-lg text-gold">Three steps: your details, pay by UPI QR, then send the UTR on WhatsApp. We confirm every order in chat.</p>
    <ol className="mt-9 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Checkout progress">
      {steps.map((s, i) => <li key={s} aria-current={step === i + 1 ? 'step' : undefined}
        className={`flex items-center justify-center gap-2 rounded-full px-2 py-3 text-center text-[12px] font-bold sm:text-sm ${step > i + 1 ? 'bg-black text-goldbg' : step === i + 1 ? 'bg-goldbg text-black shadow-lg' : 'border hairline bg-milk/70 text-gold/70'}`}>
        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${step > i + 1 ? 'bg-goldbg text-black' : 'bg-black/10'}`}>{step > i + 1 ? <Check size={13} /> : i + 1}</span>
        <span className="hidden min-[420px]:inline">{s}</span><span className="min-[420px]:hidden">{['Details', 'Pay', 'Submit'][i]}</span>
      </li>)}
    </ol>
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_360px]">
      <div key={step} className="swap-in order-2 rounded-[18px] border hairline bg-milk p-5 shadow-[0_24px_60px_rgba(90,64,20,.14)] sm:p-10 lg:order-1">
        {step === 1 && <>
          <h2 className="font-serif text-4xl text-gold">Choose your liners</h2>
          <p className="mt-2 text-gold/80">Select one or both — tick Round, Square, or both, then set quantity for each.</p>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3" role="group" aria-label="Products — select one or both">
            {products.map(x => { const q = qtys[x.slug] || 0; const isSelected = q > 0; return <article key={x.slug}
              className={`min-w-0 overflow-hidden rounded-[14px] border-2 transition ${isSelected ? 'border-goldbright bg-cream shadow-lg' : 'hairline bg-cream/60'}`}>
              <button type="button" role="checkbox" aria-checked={isSelected} aria-label={`${isSelected ? 'Remove' : 'Add'} ${x.name}`} onClick={() => toggleProduct(x.slug)} className="block w-full text-left">
                <span className="relative block bg-[#eadfc9]"><img src={x.img} alt="" className="aspect-[4/3] w-full object-contain p-3" />
                  <span aria-hidden="true" className={`absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-[7px] border-2 shadow ${isSelected ? 'border-goldbright bg-goldbg text-black' : 'border-gold/50 bg-white/90 text-transparent'}`}><Check size={17} strokeWidth={3.5} /></span>
                </span>
                <span className="block p-3 sm:p-3.5">
                  <span className="block font-serif text-xl leading-tight text-gold">{x.name}</span>
                  <span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${isSelected ? 'bg-goldbg text-black' : 'border hairline text-gold/75'}`}>{isSelected ? '✓ Selected' : 'Tap to add'}</span>
                  <span className="mt-1.5 block text-sm leading-snug text-gold/80">{x.oneLiner}</span>
                  <span className="mt-1 block text-sm font-bold text-gold">{priceText(x)} each</span>
                </span>
              </button>
              <div className="flex items-center justify-center gap-1 border-t hairline px-2 py-2.5 min-[380px]:justify-between sm:px-3.5">
                <span className="hidden text-sm font-bold text-gold min-[380px]:inline">Qty</span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <button type="button" aria-label={`Decrease ${x.name} quantity`} onClick={() => setQtyFor(x.slug, q - 1)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border hairline text-lg font-bold text-gold disabled:opacity-40" disabled={q <= 0}>−</button>
                  <strong className="w-5 text-center text-lg text-gold min-[380px]:w-6" aria-live="polite" aria-label={`${x.name} quantity ${q}`}>{q}</strong>
                  <button type="button" aria-label={`Increase ${x.name} quantity`} onClick={() => setQtyFor(x.slug, q + 1)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-goldbg text-lg font-bold text-black disabled:opacity-40" disabled={q >= 10}>+</button>
                </span>
              </div>
            </article> })}
          </div>
          {tried && errors.selection && <p role="alert" className="mt-4 rounded-[10px] bg-red-50 px-4 py-3 font-bold text-red-900">{errors.selection}</p>}
          {selected.length > 0 && <p className="mt-4 rounded-[10px] bg-cream px-4 py-3 font-bold text-gold" aria-live="polite">{selected.map(x => `${x.name} × ${qtys[x.slug]}`).join(' + ')}{total ? ` = ${inr(total)}` : ''}</p>}
          <h2 className="mt-10 font-serif text-4xl text-gold">Delivery details</h2>
          <p className="mt-2 text-gold/80">Only 4 one-line details — nothing extra.</p>
          <div className="mt-6 grid gap-5">
            <label className={label}>Name
              <input className={field('name')} value={f.name} onChange={e => set('name', e.target.value)} autoComplete="name" placeholder="Your full name" />{errText('name')}</label>
            <label className={label}>Phone / WhatsApp
              <input className={field('phone')} inputMode="numeric" maxLength={10} value={f.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, ''))} autoComplete="tel" placeholder="10-digit number" />{errText('phone')}</label>
            <label className={label}>Address (one line)
              <input className={field('address')} value={f.address} onChange={e => set('address', e.target.value)} autoComplete="street-address" placeholder="House no, street, area, landmark" />{errText('address')}</label>
            <label className={label}>City + PIN code (one line)
              <input className={field('cityPin')} value={f.cityPin} onChange={e => set('cityPin', e.target.value)} autoComplete="postal-code" placeholder="e.g. Hyderabad 500049" />{errText('cityPin')}</label>
          </div>
          {tried && Object.keys(errors).length > 0 && <p role="alert" className="mt-6 rounded-[10px] bg-red-50 px-4 py-3 font-bold text-red-900">Please fix the highlighted fields above.</p>}
          <button onClick={next} className="btn btn-gold mt-8 w-full !min-h-14 text-lg">Continue to payment <ArrowRight size={17} /></button>
          <p className="mt-3 text-center text-sm text-gold/80">No payment yet — next step shows the UPI QR.</p>
        </>}
        {step === 2 && <>
          <h2 className="font-serif text-4xl text-gold">Pay by UPI</h2>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border hairline bg-cream px-4 py-3.5">
            <p className="text-gold"><strong>{f.name}</strong> · {f.phone}<br /><span className="text-sm">{f.address}, {f.cityPin}</span></p>
            <button onClick={() => setStep(1)} className="font-bold text-gold underline underline-offset-4">Edit details</button>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-gold">Scan with any UPI app — GPay, PhonePe, Paytm.{total ? <> Amount to pay: <strong>{inr(total)}</strong> ({selected.map(x => `${x.name} ${priceText(x)} × ${qtys[x.slug]}`).join(' + ')}).</> : ' Confirm the amount on WhatsApp before paying.'}</p>
          {!upiReady() && <p role="alert" className="mt-5 rounded-[12px] bg-black px-5 py-4 text-center font-bold leading-relaxed text-goldbg">UPI ID pending from company — do not pay yet. Confirm payment on WhatsApp first; the QR activates once Morphera Home shares its UPI ID.</p>}
          <div className="relative mx-auto mt-8 w-fit rounded-[18px] border-2 border-goldbright/60 bg-white p-5 shadow-[0_20px_50px_rgba(90,64,20,.18)]">
            {qr && <img src={qr} alt={upiReady() ? 'UPI payment QR code' : 'Placeholder QR — UPI ID pending'} className={`h-64 w-64 ${upiReady() ? '' : 'opacity-30 blur-[1px]'}`} />}
            {!upiReady() && <p className="absolute inset-x-5 top-1/2 -translate-y-1/2 rounded-[10px] bg-goldbg px-3 py-3 text-center font-bold text-black">QR not active yet</p>}
          </div>
          {upiReady()
            ? <div className="mt-6 text-center">
                <p className="text-gold">UPI ID: <strong>{CONFIG.UPI_ID}</strong> · {CONFIG.UPI_PAYEE_NAME}</p>
                <a href={upiLink} className="btn btn-line mx-auto mt-4 flex w-fit">Open UPI app to pay</a>
              </div>
            : <a href={wa(`Hi Morphera Home, I want to order:\n${orderLines.map(line => `- ${line}`).join('\n')}\n${total ? `Total: ${inr(total)}\n` : ''}Please confirm the amount and payment details.`)} target="_blank" rel="noreferrer" className="btn btn-gold mx-auto mt-6 flex w-fit"><MessageCircle size={17} /> Confirm payment on WhatsApp</a>}
          <div className="mt-10 border-t hairline pt-8">
            <label className={label}>UTR / reference number after payment
              <input className={`${field('utr')} tracking-[.18em] ${utrTried && !utrOk ? '!border-red-700' : ''} ${utrOk ? '!border-green-700' : ''}`}
                value={utr} onChange={e => setUtr(e.target.value.replace(/[^A-Za-z0-9]/g, '').slice(0, 12))} placeholder="12-digit UTR" maxLength={12} autoComplete="off" /></label>
            <p className="mt-2 flex justify-between text-sm text-gold/80"><span>Find it in your UPI app payment history. We verify payment with this number.</span><span className="shrink-0 font-bold">{utr.length}/12</span></p>
            {utrTried && !utrOk && <p role="alert" className="mt-2 font-bold text-red-800">Enter the full 12-digit UTR / reference number from your UPI app.</p>}
            {utrOk && <p className="mt-2 flex items-center gap-1.5 font-bold text-green-800"><Check size={16} /> UTR looks complete.</p>}
            <button onClick={submit} className="btn btn-gold mt-6 w-full !min-h-14 text-lg"><MessageCircle size={19} /> Submit order on WhatsApp</button>
            <button onClick={() => setStep(1)} className="mt-3 w-full py-2 font-bold text-gold underline underline-offset-4">Back to details</button>
          </div>
        </>}
        {step === 3 && <div className="py-8 text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-goldbg text-black shadow-lg"><Check size={38} /></span>
          <h2 className="mt-6 font-serif text-5xl text-gold">Order sent to WhatsApp</h2>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-gold">Press send in WhatsApp if the message is not sent yet. Morphera Home will verify your UTR and confirm dispatch in chat.</p>
          <dl className="mx-auto mt-7 max-w-sm space-y-2 rounded-[14px] border hairline bg-cream p-5 text-left text-gold">
            {selected.map(x => <div key={x.slug} className="flex justify-between gap-4"><dt>{x.name}</dt><dd className="font-bold">× {qtys[x.slug]}{x.price ? ` · ${inr(x.price * qtys[x.slug])}` : ''}</dd></div>)}
            {total ? <div className="flex justify-between border-t hairline pt-2"><dt>Total</dt><dd className="font-bold">{inr(total)}</dd></div> : null}
            <div className="flex justify-between"><dt>UTR</dt><dd className="font-bold tracking-wider">{utr}</dd></div>
            <div className="flex justify-between gap-4"><dt>Deliver to</dt><dd className="text-right font-bold">{f.cityPin}</dd></div>
          </dl>
          <a href="/" className="btn btn-gold mt-8">Back to home</a>
        </div>}
      </div>
      <aside className="order-1 min-w-0 rounded-[18px] border hairline bg-milk p-4 shadow-[0_24px_60px_rgba(90,64,20,.14)] sm:p-7 lg:order-2 lg:sticky lg:top-28">
        <h2 className="font-serif text-3xl text-gold">Order summary</h2>
        {selected.length ? <ul className="mt-5 space-y-4">
          {selected.map(x => <li key={x.slug} className="flex items-start gap-3">
            <span className="block aspect-square w-14 shrink-0 overflow-hidden rounded-[12px] bg-[#eadfc9] min-[380px]:w-16">
              <img src={x.img} alt={x.name} className="h-full w-full object-contain p-1.5" /></span>
            <dl className="min-w-0 flex-1 text-gold">
              <div><dt className="font-serif text-xl leading-tight">{x.name}</dt>
                <dd className="mt-0.5 text-sm leading-snug opacity-90">{x.oneLiner}</dd></div>
              <div className="mt-1.5 flex items-baseline justify-between gap-3 text-[15px]"><dt>{priceText(x)} × {qtys[x.slug]}</dt><dd className="whitespace-nowrap font-bold">{x.price ? inr(x.price * qtys[x.slug]) : 'On WhatsApp'}</dd></div>
            </dl>
          </li>)}
        </ul> : <p className="mt-5 rounded-[10px] bg-cream px-3.5 py-3 font-bold text-gold">No liner selected yet — tick Round, Square, or both.</p>}
        <dl className="mt-4 text-gold">
          <div className="flex items-baseline justify-between gap-4"><dt>Total quantity</dt><dd className="font-bold">{totalQty}</dd></div>
          <div className="mt-2 flex items-baseline justify-between gap-4 border-t hairline pt-3 text-lg"><dt>Amount</dt><dd className="whitespace-nowrap font-bold">{total ? inr(total) : selected.length ? 'On WhatsApp' : '—'}</dd></div>
        </dl>
        {selected.length > 0 && !total && <p className="mt-3 rounded-[10px] bg-cream px-3.5 py-2.5 text-sm font-bold text-gold">Price is confirmed on WhatsApp before you pay — no hidden amount.</p>}
        <ul className="mt-5 space-y-2.5 border-t hairline pt-5 text-gold">
          <li className="flex gap-2.5"><BadgeCheck className="mt-0.5 shrink-0 text-goldbright" size={19} /> 100% food-grade platinum-cure silicone</li>
          <li className="flex gap-2.5"><Flame className="mt-0.5 shrink-0 text-goldbright" size={19} /> Heat resistant up to 220°C · BPA free</li>
          <li className="flex gap-2.5"><ShieldCheck className="mt-0.5 shrink-0 text-goldbright" size={19} /> Details go only to Morphera Home on WhatsApp. Nothing is stored on this website.</li>
        </ul>
      </aside>
    </div>
  </section>
}

function Head({ t, s }: { t: string; s: string }) {
  return <div className="mx-auto max-w-3xl px-4 pt-16 text-center sm:px-10 lg:pt-24">
    <p className="eyebrow text-goldbright">Morphera Home™</p>
    <h1 className="mt-5 font-serif text-[44px] leading-[1.1] tracking-[.02em] text-gold sm:text-6xl"><Letters text={t} /></h1>
    <p className="mt-4 text-xl leading-relaxed text-gold">{s}</p>
  </div>
}
function ProductsPage() {
  return <><Head t="Shop" s="Two shapes. Your basket shape decides — measure the inside first." />
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10 lg:py-20">
      <div className="grid gap-px border hairline bg-[rgba(122,96,58,.34)] md:grid-cols-2">
        <ProductPanel p={products[0]} /><ProductPanel p={products[1]} />
      </div>
      <Reveal className="mx-auto mt-14 max-w-3xl"><SizeFinder /></Reveal>
    </section><Measurements /><ImageGallery compact /></>
}
function How() {
  return <><Head t="Size guide" s="Most liner problems are size problems. Measure the inside of your basket before ordering." /><Measurements />
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-8 lg:py-20">
      <div className="grid gap-6 sm:grid-cols-2">
        {products.map(p => <Reveal key={p.slug}><article className="overflow-hidden rounded-[12px] border hairline bg-milk">
          <div className="bg-[#eadfc9]"><img src={p.gallery[1]} alt={`${p.name} size`} className="aspect-[4/3] w-full object-contain p-6" loading="lazy" /></div>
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
        {[['/img/v15/pair-taupe.webp', 'Place the liner in the basket'], ['/img/v15/round-wings.webp', 'Cook without basket drips'], ['/img/v15/round-hand.webp', 'Wash, dry and fold away']].map(([src, alt]) =>
          <figure key={src} className="img-zoom overflow-hidden rounded-[12px] border hairline bg-[#eadfc9]">
            <img src={src} alt={alt} className="aspect-[4/3] w-full object-contain p-3" loading="lazy" />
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
      <Reveal><div className="mt-12 rounded-[12px] border hairline bg-milk p-7 sm:p-10">
        <p className="eyebrow text-goldbright">Care &amp; safety</p>
        <h2 className="mt-3 font-serif text-4xl text-gold">Use it well. Keep it longer.</h2>
        <div className="mt-7 grid gap-7 sm:grid-cols-2">
          {[['Before first use','Wash with warm water and mild soap, rinse and dry fully. Check the liner sits flat with a small gap for hot-air circulation.'],
            ['While cooking','Use up to 220°C. Keep handles clear of the heating element, do not overfill, and lift with oven gloves — silicone and food will be hot.'],
            ['Cleaning','Wash promptly after masala-heavy food. Use a soft sponge or dishwasher; avoid knives, metal scrubbers and harsh abrasives that can cut the surface.'],
            ['Storage & replacement','Dry fully before folding. Store away from sharp edges. Stop using the liner if it is cut, torn, warped or damaged, and ask Morphera Home on WhatsApp if unsure.']].map(([t,d])=>
            <div key={t} className="border-t hairline pt-5"><h3 className="font-serif text-[26px] text-gold">{t}</h3><p className="mt-2 text-lg leading-relaxed text-gold">{d}</p></div>)}
        </div>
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
  ['Operator', 'TARAPRIME GLOBAL'],
  ['Bulk / business', 'taraprimeglobal@gmail.com'],
  ['Products', 'Silicone air fryer liners — round Ø 220 mm, square 22 × 23 cm'],
]
function CompanyTable({ rows }: { rows: [string, string][] }) {
  return <dl className="divide-y divide-[rgba(122,96,58,.34)] border-y hairline">
    {rows.map(([k, v]) => <div key={k} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr]">
      <dt className="text-[12px] font-bold uppercase tracking-[.2em] text-goldbright">{k}</dt>
      <dd className="min-w-0 text-lg font-medium break-words text-gold [overflow-wrap:anywhere]">{k === 'Email' || k === 'Bulk / business' ? <a className="underline decoration-goldbright underline-offset-4" href={`mailto:${v}`}>{v}</a> : k === 'Instagram' ? <a className="underline decoration-goldbright underline-offset-4" href="https://www.instagram.com/morphera.home" target="_blank" rel="noreferrer">{v}</a> : k === 'Website' ? <a className="underline decoration-goldbright underline-offset-4" href="https://www.morpherahome.in" target="_blank" rel="noreferrer">{v}</a> : k === 'WhatsApp orders' ? <a className="underline decoration-goldbright underline-offset-4" href={wa('Hi Morphera Home, I have a question about the silicone air fryer liner.')} target="_blank" rel="noreferrer">{v}</a> : v}</dd></div>)}
  </dl>
}
function About() {
  return <><Head t="Company details" s="Morphera Home provides premium home & kitchen essentials from Hyderabad." />
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-8 lg:py-20">
      <Reveal><div className="img-zoom mb-12 overflow-hidden rounded-[12px] border hairline bg-[#eadfc9]">
        <img src="/img/v15/pair-taupe.webp" alt="Morphera Home round and square silicone liners" className="aspect-[16/9] w-full object-contain p-6" loading="lazy" />
      </div></Reveal>
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {[['/img/v15/round-wings.webp', 'Round liner with food'], ['/img/v15/square-fries.webp', 'Square liner with food'], ['/img/v15/closeup-white.webp', 'Liner handles and depth']].map(([src, alt]) =>
          <figure key={src} className="img-zoom overflow-hidden rounded-[12px] border hairline bg-[#eadfc9]">
            <img src={src} alt={alt} className="aspect-[4/3] w-full object-contain p-3" loading="lazy" />
          </figure>)}
      </div>
      <CompanyTable rows={company} />
      <p className="mt-9 text-xl leading-relaxed text-gold">
        Engineered matte-black silicone air fryer liners built for cleaner, crisper everyday cooking. Current range: premium LFGB platinum-cure liners in round and square shapes, with clear size guidance so the liner you order is the liner that fits. Orders are placed on this website or Amazon and confirmed on WhatsApp after UPI payment.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="/products" className="btn btn-gold">Shop liners <ArrowRight size={15} /></a>
        <a href={wa('Hi Morphera Home, I have a question about the silicone air fryer liner.')} target="_blank" rel="noreferrer" className="btn btn-line"><MessageCircle size={15} /> WhatsApp us</a>
      </div>
      <div className="mt-12 rounded-[12px] bg-goldbg p-7 text-black sm:p-9"><h2 className="font-serif text-4xl">Bulk &amp; business orders</h2><p className="mt-3 text-lg leading-relaxed">Operated by TARAPRIME GLOBAL. For bulk quantities, reseller enquiries or a GST invoice, email <a className="font-bold underline underline-offset-4" href="mailto:taraprimeglobal@gmail.com">taraprimeglobal@gmail.com</a> with quantity, delivery city and GST details. Pricing is confirmed before payment.</p></div>
      <div className="mt-12"><Faqs items={faqs.slice(1,5)} /></div>
    </section></>
}
function Contact() {
  return <><Head t="Contact" s="Orders and questions are handled on WhatsApp — no call option." />
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-8 lg:py-20">
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        <figure className="img-zoom overflow-hidden rounded-[12px] bg-[#eadfc9]"><img src="/img/v15/round-wings.webp" alt="Morphera Home round liner with cooked food" className="aspect-[16/9] w-full object-contain p-3" loading="lazy" /></figure>
        <figure className="img-zoom overflow-hidden rounded-[12px] bg-[#eadfc9]"><img src="/img/v15/square-fries.webp" alt="Morphera Home square liner with cooked food" className="aspect-[16/9] w-full object-contain p-3" loading="lazy" /></figure>
      </div>
      <CompanyTable rows={company.slice(1, 9)} />
      <div className="mt-10 flex flex-wrap gap-3">
        <a href={wa('Hi Morphera Home, I have a question about the silicone air fryer liner.')} target="_blank" rel="noreferrer" className="btn btn-gold"><MessageCircle size={15} /> WhatsApp us</a>
        <a href="/checkout" className="btn btn-line">Buy now</a>
      </div>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gold">For a faster answer, include your air fryer model, basket shape and inside measurements in your first message.</p>
    </section></>
}
const policies: Record<string,{title:string;intro:string;sections:[string,string][]}> = {
  '/shipping-policy': {title:'Shipping policy',intro:'How Morphera Home orders are confirmed and dispatched.',sections:[
    ['Order confirmation','Website orders are confirmed on WhatsApp after delivery details and UPI payment/UTR are verified. Please check the product, quantity, address and phone number in the confirmation message.'],
    ['Dispatch & delivery','Dispatch timing, courier and delivery estimate are confirmed for your PIN code before dispatch. Delivery times can vary by location and courier conditions.'],
    ['Address problems','If the address or phone number is wrong, tell Morphera Home on WhatsApp immediately. Changes may not be possible after dispatch.'],
    ['Damaged or wrong item','Message Morphera Home on WhatsApp promptly after delivery with photos of the outer package and product so the team can check and help.']]},
  '/returns-policy': {title:'Returns policy',intro:'What to do if something is wrong with your order.',sections:[
    ['Wrong or damaged item','Contact Morphera Home on WhatsApp promptly with your order details and clear photos. The team will verify the issue and confirm the next step.'],
    ['Size issues','Please measure your basket inside before ordering and use the compatibility checker. If the size is wrong, contact Morphera Home before using the liner; return eligibility is confirmed in chat.'],
    ['Condition','Keep the product and packaging until Morphera Home confirms how to proceed. Used or damaged items may not be eligible unless the issue is a product defect.'],
    ['Refunds','Approved refunds are processed to the original payment method after verification. Timing depends on the payment provider and bank.']]},
  '/cancellation-policy': {title:'Cancellation policy',intro:'Cancelling or changing a Morphera Home order.',sections:[
    ['Before dispatch','Message Morphera Home on WhatsApp as soon as possible. Orders can normally be changed or cancelled before dispatch.'],
    ['After dispatch','Once an order has been dispatched, cancellation may not be possible. Contact Morphera Home and the team will explain the available options.'],
    ['Refunds','Approved cancellations are refunded to the original payment method after verification. Any non-recoverable charges, if applicable, will be explained before confirmation.']]},
  '/privacy-policy': {title:'Privacy policy',intro:'What information Morphera Home uses to fulfil orders.',sections:[
    ['Information you share','Checkout asks for name, phone, delivery address and order details. Submitting opens WhatsApp with those details; this website does not store your checkout form.'],
    ['How it is used','Your details are used to verify payment, confirm and deliver the order, and respond to support or bulk enquiries.'],
    ['Sharing','Details may be shared only where needed for delivery, payment verification or legal compliance. Morphera Home does not sell customer contact details.'],
    ['Your choices','You can ask Morphera Home on WhatsApp or by email to correct your details or stop non-essential messages.']]},
  '/terms': {title:'Terms of use',intro:'Basic terms for ordering from Morphera Home.',sections:[
    ['Product & fit','Check basket shape, inside measurements and capacity before ordering. Product colour and appearance may vary slightly by screen and lighting.'],
    ['Prices & payment','Prices, offers, delivery charges and Amazon availability can change. The amount confirmed on WhatsApp or shown on Amazon at payment applies.'],
    ['Safe use','Use the liner only as directed, up to 220°C, and stop using it if cut, torn or damaged. Follow your air fryer manufacturer instructions.'],
    ['Operator','Morphera Home is operated by TARAPRIME GLOBAL. Bulk and business enquiries: taraprimeglobal@gmail.com.']]},
}
function PolicyPage({path}:{path:string}) {
  const policy = policies[path]
  return <><Head t={policy.title} s={policy.intro} />
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-8 lg:py-20">
      {policy.sections.map(([t,d])=><Reveal key={t}><div className="border-t hairline py-7">
        <h2 className="font-serif text-[30px] text-gold">{t}</h2>
        <p className="mt-2 text-lg leading-relaxed text-gold">{d}</p></div></Reveal>)}
      <p className="mt-8 text-gold">Questions? WhatsApp Morphera Home at +91 90598 78774 or email <a className="underline decoration-goldbright underline-offset-4" href="mailto:support.morpherahome@gmail.com">support.morpherahome@gmail.com</a>.</p>
    </section></>
}
function Footer({ path = '' }: { path?: string }) {
  const col = (title: string, links: [string, string][]) => <div>
    <p className="footer-head">{title}</p>
    {links.map(([l, h]) => <a key={h} href={h} className="footer-link">{l}</a>)}
  </div>
  return <footer className="site-footer">
    <div className="footer-cta">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-8 sm:px-10">
        <p className="font-serif text-[26px] leading-tight text-black sm:text-[32px]">Cook crisp. <span className="footer-cta-gold">Lift clean.</span></p>
        <div className="flex flex-wrap gap-3">
          <a href="/checkout" className="btn btn-gold">Buy now <ArrowRight size={15} /></a>
          <a href={wa('Hi Morphera Home, I have a question about your liners.')} target="_blank" rel="noreferrer" className="btn footer-btn-dark">WhatsApp <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </div>
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-10 md:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_.8fr_.9fr]">
      <div><Logo footer />
        <p className="mt-6 max-w-sm text-lg leading-relaxed text-gold">Premium platinum-cure silicone air fryer liners. Round Ø 220 mm for 5L+ baskets, square 22 × 23 cm for 5.5L+ baskets. Heat resistant up to 220°C.</p>
        <p className="footer-badge">100% Food-Grade · BPA Free · Dishwasher Safe</p></div>
      {col('Shop', [['Round Liner', '/products/round-liner'], ['Square Liner', '/products/square-liner'], ['All products', '/products'], ['Checkout', '/checkout'], ['How to use', '/how-to-use']])}
      {col('Company', [['About', '/about'], ['Contact', '/contact'], ['Instagram', 'https://www.instagram.com/morphera.home'], ['www.morpherahome.in', 'https://www.morpherahome.in']])}
      <div><p className="footer-head">Support</p>
        <p className="footer-contact">Morphera Home<sup>TM</sup><br />Operated by TARAPRIME GLOBAL<br />New Hafeezpet, Miyapur, Hyderabad</p>
        <a className="footer-link" href="mailto:support.morpherahome@gmail.com">support.morpherahome@gmail.com</a>
        <a className="footer-link" href={wa('Hi Morphera Home, I have a question about your liners.')} target="_blank" rel="noreferrer">WhatsApp +91 90598 78774</a>
        <p className="footer-note">Bulk / GST orders: taraprimeglobal@gmail.com</p></div>
    </div>
    <div className="footer-policies">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-2 px-5 py-4 sm:px-10">
        {[['Shipping', '/shipping-policy'], ['Returns', '/returns-policy'], ['Cancellation', '/cancellation-policy'], ['Privacy', '/privacy-policy'], ['Terms', '/terms']].map(([l, h]) =>
          <a key={h} href={h} className="footer-policy-link">{l}</a>)}
      </div>
    </div>
    <div className="footer-bottom">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-6 text-sm font-medium sm:px-10">
        <span>© 2026 Morphera Home<sup>TM</sup> · Premium Premium Home &amp; Kitchen Essentials</span>
        <span>Website by <strong>StaffArc</strong></span>
      </div>
    </div>
    {path !== '/checkout' && <div className="fixed right-3 bottom-3 z-50 sm:hidden">
      <a href="/checkout" className="btn btn-gold !min-h-11 !px-5 shadow-2xl"><ShoppingCart size={16} /> Buy now</a>
    </div>}
  </footer>
}
function Loader() {
  const [phase, setPhase] = useState<'show' | 'leaving' | 'gone'>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'gone' : 'show')
  useEffect(() => {
    if (phase === 'gone') { document.documentElement.classList.add('hero-ready'); return }
    const leave = () => { document.documentElement.classList.add('hero-ready'); setPhase(p => p === 'show' ? 'leaving' : p) }
    const t1 = setTimeout(leave, 1150)
    const events: (keyof WindowEventMap)[] = ['pointerdown', 'wheel', 'touchmove', 'keydown']
    events.forEach(e => window.addEventListener(e, leave, { passive: true }))
    return () => { clearTimeout(t1); events.forEach(e => window.removeEventListener(e, leave)) }
  }, [phase])
  useEffect(() => {
    if (phase !== 'leaving') return
    const t = setTimeout(() => setPhase('gone'), 480)
    return () => clearTimeout(t)
  }, [phase])
  if (phase === 'gone') return null
  return <div className={`site-loader ${phase === 'leaving' ? 'is-leaving' : ''}`} role="status" aria-label="Loading Morphera Home">
    <div className="loader-inner">
      <span className="loader-ring"><img src="/img/logo-mark-gold.png" alt="" /></span>
      <span className="loader-word font-serif" aria-hidden="true">
        {[...'MORPHERA HOME'].map((ch, i) => <span key={i} className="loader-letter" style={{ '--i': i } as React.CSSProperties}>{ch}</span>)}
      </span>
      <span className="loader-sub">Premium Home &amp; Kitchen Essentials</span>
      <span className="loader-line" aria-hidden="true"><i /></span>
    </div>
  </div>
}
export default function App() {
  const path = location.pathname.replace(/\/$/, '') || '/'
  const product = products.find(p => path === `/products/${p.slug}`)
  useEffect(() => { document.title = product ? `${product.name} ${product.size} — Morphera Home` : 'Morphera Home — Silicone Air Fryer Liners' }, [product])
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.add('hero-ready'), 1900)
    return () => clearTimeout(t)
  }, [])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach(img => {
        gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none',
          scrollTrigger: { trigger: img.parentElement || img, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.utils.toArray<HTMLElement>('.parallax-soft').forEach(img => {
        gsap.fromTo(img, { y: 10 }, { y: -10, ease: 'none',
          scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      const bar = document.querySelector('.scroll-progress')
      if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: .3 } })
      const hero = document.querySelector('.hero-figure')
      if (hero) gsap.to(hero, { y: -16, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top 85%', end: 'bottom top', scrub: .6 } })
      const heroCopy = document.querySelector('.hero-copy')
      if (heroCopy) gsap.to(heroCopy, { y: -26, ease: 'none',
        scrollTrigger: { trigger: '.hero-stage', start: 'top top', end: 'bottom top', scrub: .6 } })
      gsap.utils.toArray<HTMLElement>('.hero-glow').forEach((glow, i) => {
        gsap.to(glow, { y: i ? 54 : -38, x: i ? -24 : 28, ease: 'none',
          scrollTrigger: { trigger: '.hero-stage', start: 'top top', end: 'bottom top', scrub: .8 } })
      })
    })
    const t = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => { clearTimeout(t); ctx.revert() }
  }, [path])
  return <div className={`min-h-screen bg-cream sm:pb-0 ${path === '/checkout' ? '' : 'pb-[64px]'}`}>
    <Loader />
    <Header path={path} />
    <main>
      {path === '/' && <Home />}
      {path === '/products' && <ProductsPage />}
      {product && <ProductPage p={product} />}
      {path === '/checkout' && <Checkout />}
      {path === '/how-to-use' && <How />}
      {path === '/about' && <About />}
      {path === '/contact' && <Contact />}
      {policies[path] && <PolicyPage path={path} />}
      {!['/', '/products', '/checkout', '/how-to-use', '/about', '/contact'].includes(path) && !policies[path] && !product &&
        <section className="px-4 py-24 text-center">
          <h1 className="font-serif text-6xl text-gold">Page not found</h1>
          <a href="/products" className="btn btn-gold mt-8">Shop liners</a>
        </section>}
    </main>
    <Footer path={path} />
  </div>
}
