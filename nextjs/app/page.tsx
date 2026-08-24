"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, RotateCcw, Camera, ChevronRight, ChevronLeft, FlaskConical, Blocks, Palette, Puzzle, BookOpen, Baby, Clock, Heart, Quote } from "lucide-react";
import { api } from "@/lib/api/client";
import { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useEffect, useState } from "react";

const selectionNotes = [
  { label: "PLAY VALUE", title: "Hands-on first", text: "The collection focuses on activities children can build, arrange, draw, match, read, sort, and explore directly." },
  { label: "USEFUL DETAILS", title: "Know what is included", text: "Product pages surface published age guidance, materials, piece counts, options, and imagery before an item reaches the cart." },
  { label: "CATEGORY FIT", title: "Organized by how children play", text: "Each item is placed according to its primary activity, so a jigsaw appears with puzzles and a stamp set appears with arts and crafts." },
  { label: "CLEAR AVAILABILITY", title: "Unavailable means unavailable", text: "Purchase actions follow the selected product option and stay disabled when no listed option is currently available." },
];
const trustItems = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
  { icon: Blocks, title: "Open-Ended Play", desc: "Made for active imaginations" },
  { icon: RotateCcw, title: `${siteConfig.policies.returnWindowDays}-Day Returns`, desc: "For eligible unused items" },
  { icon: Camera, title: "Real Product Photography", desc: "Images from each product listing" },
];
const categories = [
  { icon: FlaskConical, name: "STEM & Science", desc: "Hands-on experiments", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800" },
  { icon: Blocks, name: "Building", desc: "Blocks & construction", img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800" },
  { icon: Palette, name: "Arts & Crafts", desc: "Creative making", img: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800" },
  { icon: Puzzle, name: "Puzzles", desc: "Logic & problem-solving", img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800" },
  { icon: BookOpen, name: "Reading", desc: "Letters & language", img: "https://images.unsplash.com/photo-1490633874781-1c63cc424610?w=800" },
  { icon: Baby, name: "Sensory", desc: "Motor skills", img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800" },
];
const principles = [
  { icon: Puzzle, title: "Hands-On Variety", desc: "Explore construction, experiments, creative making, language activities, puzzles, and sensory play in one clearly organized collection.", num: "01" },
  { icon: BookOpen, title: "Practical Product Details", desc: "Published age guidance, materials, included pieces, images, and available options are shown on each product page.", num: "02" },
  { icon: Heart, title: "Room to Explore", desc: "Many items support repeat play through building, arranging, storytelling, experimenting, and trying a new solution.", num: "03" },
];
const guides = [
  { title: "Ideas for Open-Ended Play", desc: "Simple ways to invite building, sorting, storytelling, and creative experiments.", img: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efb5?w=800", rt: "6 min" },
  { title: "Choosing a STEM Activity by Age", desc: "Questions to consider when comparing science and engineering activities.", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800", rt: "8 min" },
  { title: "Organizing Learning Toys at Home", desc: "A practical approach to keeping materials visible, accessible, and easy to rotate.", img: "https://images.unsplash.com/photo-1490633874781-1c63cc424610?w=800", rt: "10 min" },
];

export default function HomePage() {
  const [f, setF] = useState<Product[]>([]);
  const [ld, setLd] = useState(true);
  const [activeNote, setActiveNote] = useState(0);
  useEffect(() => { api.getProducts({ limit: 4 }).then((l) => { setF(l); setLd(false); }); }, []);

  return (<>
    {/* 1. HERO — 全宽沉浸式图片+底部叠加文字 (非左右分栏) */}
    <section className="relative min-h-[100dvh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&q=80" alt="Children playing with educational toys" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)]/60 via-transparent to-transparent" />
      </div>
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 lg:px-8 pb-20 lg:pb-32">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <p className="text-[var(--accent)] text-sm font-mono tracking-[0.2em] mb-4">HANDS-ON PLAY · CURIOUS MINDS</p>
          <h1 className="font-display text-5xl lg:text-8xl leading-[0.9] mb-6 tracking-tighter max-w-3xl">
            <span className="block text-[var(--text)]">Growing</span>
            <span className="block brand-text">curious minds</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg lg:text-xl mb-8 max-w-xl leading-relaxed">Explore building sets, puzzles, art materials, language activities, and sensory toys selected for active, hands-on play.</p>
          <div className="flex flex-wrap gap-4">
            <Button href="/shop" className="glow-cta">Shop Toys <ChevronRight size={18} /></Button>
            <Button href="/about" variant="ghost">Our Approach</Button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* 2. CATEGORIES — 横向滚动snap卡片 (非Bento网格) */}
    <section className="py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 mb-8">
        <RevealOnScroll className="flex items-end justify-between">
          <div><h2 className="font-display text-4xl lg:text-5xl tracking-tighter"><span className="metal-text">Browse by category</span></h2></div>
          <div className="hidden md:flex gap-2">
            <button type="button" aria-label="Scroll categories backward" onClick={() => { const el = document.getElementById('cat-scroll'); el?.scrollBy({ left: -300, behavior: 'smooth' }); }} className="btn-ghost w-10 h-10 p-0 flex items-center justify-center"><ChevronLeft size={18} /></button>
            <button type="button" aria-label="Scroll categories forward" onClick={() => { const el = document.getElementById('cat-scroll'); el?.scrollBy({ left: 300, behavior: 'smooth' }); }} className="btn-ghost w-10 h-10 p-0 flex items-center justify-center"><ChevronRight size={18} /></button>
          </div>
        </RevealOnScroll>
      </div>
      <div id="cat-scroll" className="flex gap-6 overflow-x-auto pb-6 px-4 lg:px-8 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {categories.map((cat, i) => (
          <Link key={i} href={`/shop?cat=${cat.name.toLowerCase().split(" ")[0]}`} className="group block snap-start flex-shrink-0 w-72">
            <div className="relative overflow-hidden" style={{ borderRadius: '0' }}>
              <div className="aspect-[3/4] overflow-hidden relative">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <cat.icon size={28} className="text-white mb-3" />
                  <h3 className="font-display text-xl text-white mb-1">{cat.name}</h3>
                  <p className="text-sm text-white/60">{cat.desc}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>

    {/* 3. BRAND STORY — 全宽背景图+叠加文字 (非左右分栏) */}
    <section className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1920&q=80" alt="Children learning together" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[var(--bg)]/85" />
      </div>
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="max-w-2xl">
          <RevealOnScroll>
            <h2 className="font-display text-4xl lg:text-6xl tracking-tighter mb-6 text-[var(--text)]">A clearer path<br/>to hands-on play</h2>
            <div className="divider-brand w-32 mb-6" />
            <p className="text-[var(--text-secondary)] text-lg mb-4 leading-relaxed">Sprout brings together educational toys across six distinct ways to play, with product details and available options kept easy to compare.</p>
            <p className="text-[var(--text-secondary)] text-lg mb-8 leading-relaxed">Browse by the activity a child will actually do: construct, experiment, create, solve, read, sort, move, and imagine.</p>
            <Button href="/about" variant="outline" size="md">Our Approach <ChevronRight size={16} /></Button>
          </RevealOnScroll>
        </div>
      </div>
    </section>

    {/* 4. FEATURED — 非对称1大3小 (非4列等分) */}
    <section className="py-24 lg:py-32 section-elevated">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <RevealOnScroll className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div><h2 className="font-display text-4xl lg:text-5xl tracking-tighter"><span className="metal-text">Top picks</span></h2></div>
          <Button href="/shop" variant="outline" size="md">View All <ChevronRight size={16} /></Button>
        </RevealOnScroll>
        {ld ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-96 skeleton-shimmer rounded-lg" />
            <div className="grid grid-cols-3 gap-6"><div className="h-44 skeleton-shimmer rounded-lg" /><div className="h-44 skeleton-shimmer rounded-lg" /><div className="h-44 skeleton-shimmer rounded-lg" /></div>
          </div>
        ) : f.length >= 4 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevealOnScroll className="lg:row-span-2">
              <ProductCard key={f[0].id} product={f[0]} index={0} />
            </RevealOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-4">
              {f.slice(1, 4).map((p, i) => (
                <RevealOnScroll key={p.id} delay={i * 0.08}>
                  <ProductCard product={p} index={i + 1} />
                </RevealOnScroll>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>

    {/* 5. WHY SPROUT — 全宽垂直堆叠叙事条 (非3列等分卡片) */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12">
        <h2 className="font-display text-4xl lg:text-5xl tracking-tighter mb-4"><span className="metal-text">Why Sprout</span></h2>
      </RevealOnScroll>
      <div className="space-y-0">
        {principles.map((p, i) => (
          <RevealOnScroll key={i} delay={i * 0.1}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-t border-[var(--border)] last:border-b items-start">
              <div className="md:col-span-2">
                <span className="font-mono text-3xl text-[var(--accent)]/30">{p.num}</span>
              </div>
              <div className="md:col-span-1 flex md:justify-center">
                <p.icon size={32} className="text-[var(--accent)]" />
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl text-[var(--text)]">{p.title}</h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>

    {/* 6. SELECTION NOTES — 单条大叙事+横向滚动 (非3列等分) */}
    <section className="py-24 lg:py-32 section-elevated overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <RevealOnScroll className="mb-12">
          <h2 className="font-display text-4xl lg:text-5xl tracking-tighter"><span className="metal-text">How the collection works</span></h2>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="relative">
            <Quote size={48} className="text-[var(--accent)]/20 mb-4" />
            <div className="overflow-hidden">
              <motion.div
                key={activeNote}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-display text-2xl lg:text-4xl leading-tight text-[var(--text)] mb-6 max-w-4xl tracking-tight">
                  {selectionNotes[activeNote].text}
                </p>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm font-medium text-[var(--text)]">{selectionNotes[activeNote].title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{selectionNotes[activeNote].label}</p>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="flex items-center gap-2 mt-8">
              {selectionNotes.map((note, i) => (
                <button key={note.title} type="button" aria-label={`Show ${note.title}`} onClick={() => setActiveNote(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i === activeNote ? "w-8 bg-[var(--accent)]" : "w-1.5 bg-[var(--border)]"}`} />
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>

    {/* 7. TRUST STRIP — 4个信任标识横向条 (顺序靠后) */}
    <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, i) => (
            <RevealOnScroll key={i} delay={i * 0.08} className="flex items-center gap-3">
              <item.icon size={22} className="text-[var(--accent)] flex-shrink-0" />
              <div><p className="text-sm font-medium text-[var(--text)]">{item.title}</p><p className="text-xs text-[var(--text-muted)]">{item.desc}</p></div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* 8. GUIDES — 3篇文章卡片 */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12">
        <h2 className="font-display text-4xl lg:text-5xl tracking-tighter"><span className="metal-text">Learning guides</span></h2>
      </RevealOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guides.map((g, i) => (
          <RevealOnScroll key={i} delay={i * 0.1}>
            <Link href="/about" className="group block">
              <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 group-hover:shadow-lg group-hover:border-[var(--accent)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={g.img} alt={g.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 text-white text-xs px-2 py-1 rounded-full"><Clock size={12} /> {g.rt}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg text-[var(--text)] mb-2 group-hover:text-[var(--accent)] transition-colors">{g.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{g.desc}</p>
                </div>
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  </>);
}
