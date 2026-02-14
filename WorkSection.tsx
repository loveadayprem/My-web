import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const redWordRef = useRef<HTMLSpanElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);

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

      // Red word entrance (12% - 30%)
      scrollTl.fromTo(
        redWordRef.current,
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0.12
      );

      // Paragraph entrance (8% - 30%)
      scrollTl.fromTo(
        paragraphRef.current,
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 0.85, ease: 'none' },
        0.08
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
        redWordRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        paragraphRef.current,
        { x: 0, opacity: 0.85 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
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

      // Subtle red word pulse
      gsap.to(redWordRef.current, {
        opacity: 0.85,
        duration: 3,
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
      id="work-section"
      className="section-pinned bg-dark z-50"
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
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80vh] w-auto object-contain z-[2] opacity-70"
      />

      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[4vw] top-[16vh] w-[36vw] z-20"
      >
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-primary-light leading-[0.95]">
          WHAT I
        </div>
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-primary-light leading-[0.95]">
          DO IS
        </div>
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] leading-[0.95]">
          <span ref={redWordRef} className="text-accent">
            HOLD SPACE
          </span>
        </div>
      </div>

      {/* Right Paragraph */}
      <p
        ref={paragraphRef}
        className="absolute right-[4vw] top-[20vh] w-[36vw] font-body text-[clamp(12px,1.1vw,14px)] text-secondary-light leading-[1.7] z-20"
      >
        Not to fix you. Not to change you. But to be with you — fully, completely, 
        without judgment — as you remember who you were before the world told you 
        who to be. I hold space for the parts of you that have been quiet, 
        the parts that have been numb, the parts that have been waiting 
        for permission to exist.
        <br /><br />
        Through <span className="text-primary-light">meditation and somatic release</span>, 
        I help you feel where your body may be holding onto what is ready to be released — 
        old patterns, unprocessed emotions, the weight you've carried for too long.
      </p>
    </section>
  );
}
