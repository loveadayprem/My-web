import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const terracottaMarkRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=160%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Background slide entrance (0% - 30%)
      scrollTl.fromTo(
        bgRef.current,
        { x: '100vw' },
        { x: 0, ease: 'none' },
        0
      );

      // Visual entrance (0% - 30%)
      scrollTl.fromTo(
        visualRef.current,
        { x: '60vw', opacity: 0, scale: 1.06 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Headline entrance (5% - 30%)
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        scrollTl.fromTo(
          headlineLines,
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none', stagger: 0.03 },
          0.05
        );
      }

      // Content entrance (10% - 30%)
      const contentBlocks = contentRef.current?.querySelectorAll('.content-block');
      if (contentBlocks) {
        scrollTl.fromTo(
          contentBlocks,
          { y: '18vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none', stagger: 0.03 },
          0.1
        );
      }

      // Terracotta mark entrance (18% - 30%)
      scrollTl.fromTo(
        terracottaMarkRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0.18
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

      if (contentBlocks) {
        scrollTl.fromTo(
          contentBlocks,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
      }

      scrollTl.fromTo(
        terracottaMarkRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { x: 0 },
        { x: '-30vw', ease: 'power2.in' },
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

  return (
    <section
      ref={sectionRef}
      id="about-section"
      className="section-pinned z-30"
    >
      {/* Light background */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cream z-0"
      />

      {/* Abstract visual */}
      <img
        ref={visualRef}
        src="/images/about_abstract.jpg"
        alt=""
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[75vh] w-auto object-contain z-[2] opacity-60"
      />

      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[4vw] top-[6vh] w-[40vw] z-20"
      >
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-primary-dark leading-[0.95]">
          MY
        </div>
        <div className="headline-line font-display text-[clamp(26px,3.8vw,60px)] text-accent leading-[0.95]">
          JOURNEY
        </div>
      </div>

      {/* Content blocks */}
      <div
        ref={contentRef}
        className="absolute right-[4vw] top-[10vh] w-[44vw] z-20 space-y-4"
      >
        <div className="content-block">
          <p className="font-body text-[clamp(12px,1vw,14px)] text-primary-dark leading-[1.7]">
            I am a <span className="text-accent font-medium">mystical self healer</span> and 
            a <span className="text-accent font-medium">space holder</span> — moving through this world 
            with empathy and deep presence, creating safe and gentle environments for others 
            to unmask and return to their truest selves.
          </p>
        </div>

        <div className="content-block">
          <p className="font-body text-[clamp(12px,1vw,14px)] text-secondary-dark leading-[1.7]">
            My energy is that of a <span className="text-primary-dark font-medium">Reflector in Human Design</span> — 
            a mirror that absorbs and reflects the energy around me. I carry the deep emotional waters of{' '}
            <span className="text-primary-dark font-medium">Pisces</span> and the transformative 
            intensity of <span className="text-primary-dark font-medium">Scorpio</span>. 
            My Life Path number is <span className="text-primary-dark font-medium">11</span> — 
            the intuitive, the illuminator, the bridge between worlds.
          </p>
        </div>

        <div className="content-block">
          <p className="font-body text-[clamp(12px,1vw,14px)] text-secondary-dark leading-[1.7]">
            My journey has also been one of <span className="text-primary-dark font-medium">ancestral and feminine wounding and healing</span>. 
            I have done the deep work of unpacking the pain passed down through generations — 
            the silence, the shame, the ways women in my lineage learned to become small. 
            In healing these wounds within myself, I have found a well of compassion for others 
            walking similar paths.
          </p>
        </div>

        <div className="content-block">
          <p className="font-body text-[clamp(12px,1vw,14px)] text-secondary-dark leading-[1.7]">
            I have walked through the darkness of depression. I know what it feels like 
            to be numb, to survive by shutting down, to believe that quietness is the only safety. 
            And I found my way out — not by forcing myself to be different, but by learning 
            to meet myself with compassion.
          </p>
        </div>

        <div className="content-block">
          <p className="font-body text-[clamp(12px,1vw,14px)] text-primary-dark leading-[1.7]">
            My path led me to work as a <span className="text-accent font-medium">community outreach worker</span>, 
            supporting vulnerable populations. This experience deepened my empathy for all of humanity. 
            I believe we do not have to agree with someone to offer them empathy — and that empathy, 
            given freely, carries immense healing power.
          </p>
        </div>

        <div className="content-block">
          <p className="font-body text-[clamp(12px,1vw,14px)] text-primary-dark leading-[1.7]">
            I believe that <span className="text-accent font-medium">we have the power within to take back control of our lives</span> — 
            to create lives filled with peace, harmony, and joy, even after experiencing the darkest days. 
            There is a path out of misery. You have the power to heal yourself. 
            I am here to walk beside you as you remember that truth.
          </p>
        </div>
      </div>

      {/* Terracotta mark */}
      <div
        ref={terracottaMarkRef}
        className="absolute left-[4vw] bottom-[4vh] w-[10px] h-[10px] bg-accent z-20"
      />
    </section>
  );
}
