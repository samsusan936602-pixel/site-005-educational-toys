'use client';
import { Reveal } from '@/components/Reveal';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-28">
      <Reveal><h1 className="font-display text-4xl tracking-tighter text-[var(--text)]">About Sprout</h1></Reveal>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Reveal>
          <div className="space-y-4 text-sm leading-relaxed opacity-75">
            <p className="text-[var(--text-secondary)]">Sprout is a browsable collection of hands-on educational toys organized around how children play: building, experimenting, making, puzzling, reading, and exploring through movement and touch.</p>
            <p className="text-[var(--text-secondary)]">Product pages keep the practical details close at hand, including age guidance, materials, included pieces, available options, and current catalog pricing.</p>
            <p className="text-[var(--text-secondary)]">The collection favors activities that invite children to manipulate real objects, try ideas, solve problems, and return with a different approach.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="bezel-outer">
            <div className="bezel-inner aspect-video overflow-hidden">
              <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200" alt="Children learning" className="w-full h-full object-cover" />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
