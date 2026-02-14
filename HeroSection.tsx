import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLImageElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const terracottaMarkRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.2 });

      // Visual fade in
      loadTl.fromTo(
        visualRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
        0
      );

      // Wordmark + mark
      loadTl.fromTo(
        [wordmarkRef.current, terracottaMarkRef.current],
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.1 },
        0.4
      );

      // Headline lines
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        loadTl.fromTo(
          headlineLines,
          { opacity: 0, x: -24 },
          { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out', stagger: 0.05 },
          0.5
        );
      }

      // Tagline + CTA
      loadTl.fromTo(
        [taglineRef.current, ctaRef.current],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.1 },
        0.8
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible when scrolling back to top
            gsap.set([visualRef.current, wordmarkRef.current, terracottaMarkRef.current], {
              opacity: 1, x: 0, scale: 1
            });
            if (headlineLines) {
              gsap.set(headlineLines, { opacity: 1, x: 0 });
            }
            gsap.set([taglineRef.current, ctaRef.current], { opacity: 1, x: 0 });
          }
        }
      });

      // Exit animations (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        visualRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-10vw', scale: 0.98, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [taglineRef.current, ctaRef.current],
        { x: 0, opacity: 1 },
        { x: '6vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [wordmarkRef.current, terracottaMarkRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.8
      );

      // Ambient visual drift
      gsap.to(visualRef.current, {
        y: '+=8',
        duration: 5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('practice-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="section-pinned bg-dark z-10"
    >
      {/* Vignette */}
      <div className="vignette" />

      {/* Organic blob decoration */}
      <div 
        className="organic-blob bg-accent"
        style={{ 
          width: '40vw', 
          height: '40vw', 
          right: '-10vw', 
          top: '-10vh' 
        }} 
      />

      {/* Wordmark */}
      <div
        ref={wordmarkRef}
        className="absolute left-[4vw] top-[4vh] z-20"
      >
        <span className="font-mono text-xs tracking-[0.18em] text-primary-light opacity-90">
          LOVE ADAY PREM
        </span>
      </div>

      {/* Terracotta mark */}
      <div
        ref={terracottaMarkRef}
        className="absolute left-[4vw] top-[7.2vh] w-[10px] h-[10px] bg-accent z-20"
      />

      {/* Abstract visual */}
      <img
        ref={visualRef}
        src="/images/hero_abstract.jpg"
        alt=""
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 h-[75vh] w-auto object-contain z-[2] opacity-80"
      />

      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[4vw] bottom-[8vh] z-20"
      >
        <div className="headline-line font-display text-[clamp(36px,5vw,80px)] text-primary-light leading-[0.95]">
          LOVE
        </div>
        <div className="headline-line font-display text-[clamp(36px,5vw,80px)] text-primary-light leading-[0.95]">
          ADAY
        </div>
        <div className="headline-line font-display text-[clamp(36px,5vw,80px)] text-accent leading-[0.95]">
          PREM
        </div>
      </div>

      {/* Tagline */}
      <div
        ref={taglineRef}
        className="absolute left-[4vw] bottom-[4vh] z-20"
      >
        <span className="font-body text-[clamp(12px,1.1vw,14px)] text-secondary-light">
          Mystical Self Healer · Space Holder
        </span>
      </div>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToNext}
        className="absolute right-[4vw] bottom-[6vh] z-20 font-mono text-xs tracking-[0.14em] text-primary-light link-hover"
      >
        Enter
      </button>
    </section>
  );
}
