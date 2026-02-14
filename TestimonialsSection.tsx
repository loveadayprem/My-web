import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Being in Love's presence feels like finally exhaling after holding my breath for years. They saw parts of me I had hidden even from myself.",
    name: "A.",
    context: "1:1 Session"
  },
  {
    quote: "The somatic release work helped me feel where I was carrying my mother's unspoken grief. For the first time, I could let it go.",
    name: "M.",
    context: "Guided Journey"
  },
  {
    quote: "In the group circle, I realized I wasn't alone in my isolation. Love creates a container so safe that vulnerability feels like coming home.",
    name: "K.",
    context: "Group Circle"
  }
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const quotesRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Visual entrance (0% - 30%)
      scrollTl.fromTo(
        visualRef.current,
        { x: '60vw', opacity: 0, scale: 1.08 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Headline entrance (0% - 30%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Quotes entrance (10% - 30%)
      const quoteCards = quotesRef.current?.querySelectorAll('.quote-card');
      if (quoteCards) {
        scrollTl.fromTo(
          quoteCards,
          { y: '20vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none', stagger: 0.04 },
          0.1
        );
      }

      // Exit animations (70% - 100%)
      scrollTl.fromTo(
        visualRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (quoteCards) {
        scrollTl.fromTo(
          quoteCards,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
      }

      // Ambient visual drift
      gsap.to(visualRef.current, {
        y: '+=8',
        duration: 6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials-section"
      className="section-pinned bg-dark z-[55]"
    >
      {/* Vignette */}
      <div className="vignette" />

      {/* Organic blob decoration */}
      <div 
        className="organic-blob bg-accent"
        style={{ 
          width: '35vw', 
          height: '35vw', 
          left: '-15vw', 
          bottom: '-15vh' 
        }} 
      />

      {/* Abstract visual */}
      <img
        ref={visualRef}
        src="/images/work_abstract.jpg"
        alt=""
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80vh] w-auto object-contain z-[2] opacity-50"
      />

      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[4vw] top-[14vh] w-[30vw] z-20"
      >
        <div className="font-display text-[clamp(24px,3.5vw,56px)] text-primary-light leading-[0.95]">
          WORDS
        </div>
        <div className="font-display text-[clamp(24px,3.5vw,56px)] text-accent leading-[0.95]">
          SHARED
        </div>
      </div>

      {/* Quote cards */}
      <div
        ref={quotesRef}
        className="absolute right-[4vw] top-[14vh] w-[46vw] space-y-5 z-20"
      >
        {testimonials.map((testimonial, index) => (
          <div 
            key={index} 
            className="quote-card border-l-2 border-accent/40 pl-5 py-1"
          >
            <p className="font-body text-[clamp(12px,1.05vw,14px)] text-primary-light leading-[1.7] italic mb-3">
              "{testimonial.quote}"
            </p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.12em] text-accent">
                {testimonial.name}
              </span>
              <span className="text-secondary-light/50">·</span>
              <span className="font-mono text-xs tracking-[0.1em] text-secondary-light">
                {testimonial.context}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Note about adding testimonials */}
      <div className="absolute left-[4vw] bottom-[8vh] z-20">
        <p className="font-body text-xs text-secondary-light/60">
          Space held for more voices to be added.
        </p>
      </div>
    </section>
  );
}
