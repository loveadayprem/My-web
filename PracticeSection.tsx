import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PracticeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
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
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        scrollTl.fromTo(
          headlineLines,
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none', stagger: 0.02 },
          0
        );
      }

      // Paragraph entrance (5% - 30%)
      scrollTl.fromTo(
        paragraphRef.current,
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 0.85, ease: 'none' },
        0.05
      );

      // CTA entrance (15% - 30%)
      scrollTl.fromTo(
        ctaRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // Exit animations (70% - 100%)
      scrollTl.fromTo(
        visualRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (headlineLines) {
        scrollTl.fromTo(
          headlineLines,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
      }

      scrollTl.fromTo(
        paragraphRef.current,
        { x: 0, opacity: 0.85 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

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

  const scrollToJourney = () => {
    const journeySection = document.getElementById('about-section');
    if (journeySection) {
      journeySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="practice-section"
      className="section-pinned bg-dark z-20"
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
          bottom: '-10vh' 
        }} 
      />

      {/* Abstract visual */}
      <img
        ref={visualRef}
        src="/images/practice_abstract.jpg"
        alt=""
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80vh] w-auto object-contain z-[2] opacity-70"
      />

      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[4vw] top-[14vh] w-[38vw] z-20"
      >
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-primary-light leading-[0.95]">
          HOW I
        </div>
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-accent leading-[0.95]">
          HOLD
        </div>
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-accent leading-[0.95]">
          SPACE
        </div>
      </div>

      {/* Right Paragraph */}
      <p
        ref={paragraphRef}
        className="absolute right-[4vw] top-[16vh] w-[38vw] font-body text-[clamp(12px,1.05vw,14px)] text-secondary-light leading-[1.75] z-20"
      >
        I create safe and gentle environments for others to unmask and return to their truest selves. 
        Through <span className="text-primary-light">meditation and somatic release</span>, I help you 
        feel where your body may be holding onto what is ready to be released — old patterns, 
        unprocessed emotions, the weight you've carried for too long.
        <br /><br />
        I live with deep intention, especially in how I relate and connect with others. 
        I value a profound sense of presence and soul connection — the kind that goes beyond 
        surface-level exchange and touches something real.
        <br /><br />
        No fixing. No rushing. Just the sacred art of being with what is, while creating 
        space for what wants to emerge.
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToJourney}
        className="absolute right-[4vw] bottom-[6vh] z-20 font-mono text-xs tracking-[0.14em] text-primary-light link-hover"
      >
        Discover my journey
      </button>
    </section>
  );
}
