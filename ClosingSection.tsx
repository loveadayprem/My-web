import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ClosingSection() {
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
          end: '+=120%',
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
          { x: 0, opacity: 1, ease: 'none', stagger: 0.03 },
          0
        );
      }

      // Paragraph + CTA entrance (10% - 30%)
      scrollTl.fromTo(
        [paragraphRef.current, ctaRef.current],
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none', stagger: 0.05 },
        0.1
      );

      // Exit animations (70% - 100%) - keep visible longer
      scrollTl.fromTo(
        visualRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.85
      );

      if (headlineLines) {
        scrollTl.fromTo(
          headlineLines,
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.85
        );
      }

      scrollTl.fromTo(
        [paragraphRef.current, ctaRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.85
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

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="closing-section"
      className="section-pinned bg-dark z-[60]"
    >
      {/* Vignette */}
      <div className="vignette" />

      {/* Organic blob decoration */}
      <div 
        className="organic-blob bg-accent"
        style={{ 
          width: '30vw', 
          height: '30vw', 
          right: '-10vw', 
          top: '-5vh' 
        }} 
      />

      {/* Abstract visual */}
      <img
        ref={visualRef}
        src="/images/closing_abstract.jpg"
        alt=""
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80vh] w-auto object-contain z-[2] opacity-65"
      />

      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[4vw] top-[16vh] w-[34vw] z-20"
      >
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-primary-light leading-[0.95]">
          CROSSING
        </div>
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-accent leading-[0.95]">
          PATHS
        </div>
      </div>

      {/* Right Paragraph */}
      <p
        ref={paragraphRef}
        className="absolute right-[4vw] top-[20vh] w-[36vw] font-body text-[clamp(12px,1.1vw,14px)] text-secondary-light leading-[1.7] z-20"
      >
        If something here resonates — if you feel that quiet recognition, 
        that sense of being seen — I invite you to connect. 
        I take a limited number of sessions each month to ensure 
        I can show up fully for each person I work with.
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToContact}
        className="absolute right-[4vw] bottom-[6vh] z-20 font-mono text-xs tracking-[0.14em] text-primary-light link-hover"
      >
        Reach out
      </button>
    </section>
  );
}
