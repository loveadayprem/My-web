import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const offerings = [
  {
    title: '1:1 Sessions',
    description: 'Personal space holding for your unmasking journey. Through meditation and somatic release, we create a container of safety where you can explore, feel, and release what your body has been holding.',
    cta: 'Learn more'
  },
  {
    title: 'Group Circles',
    description: 'Collective healing spaces where isolation dissolves into connection. Share, listen, and remember that you are not alone in your experience. Witness and be witnessed.',
    cta: 'Learn more'
  },
  {
    title: 'Guided Journeys',
    description: 'Meditative and somatic explorations to reconnect with your body, your truth, and your innate wisdom. Move at the pace of trust, releasing what is ready to be released.',
    cta: 'Learn more'
  }
];

export default function OfferingsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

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
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        scrollTl.fromTo(
          headlineLines,
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none', stagger: 0.02 },
          0
        );
      }

      // Columns entrance (10% - 30%)
      const columns = columnsRef.current?.querySelectorAll('.offering-column');
      if (columns) {
        scrollTl.fromTo(
          columns,
          { y: '22vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none', stagger: 0.03 },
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

      if (headlineLines) {
        scrollTl.fromTo(
          headlineLines,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
      }

      if (columns) {
        scrollTl.fromTo(
          columns,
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
      id="offerings-section"
      className="section-pinned bg-dark z-40"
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
        src="/images/offerings_abstract.jpg"
        alt=""
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80vh] w-auto object-contain z-[2] opacity-65"
      />

      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[4vw] top-[14vh] w-[34vw] z-20"
      >
        <div className="headline-line font-display text-[clamp(22px,3.2vw,52px)] text-primary-light leading-[0.95]">
          WAYS OF
        </div>
        <div className="headline-line font-display text-[clamp(22px,3.2vw,52px)] text-accent leading-[0.95]">
          BEING
        </div>
        <div className="headline-line font-display text-[clamp(22px,3.2vw,52px)] text-primary-light leading-[0.95]">
          TOGETHER
        </div>
      </div>

      {/* Three columns */}
      <div
        ref={columnsRef}
        className="absolute left-[4vw] right-[4vw] bottom-[8vh] grid grid-cols-3 gap-[4vw] z-20"
      >
        {offerings.map((offering, index) => (
          <div key={index} className="offering-column">
            <h3 className="font-mono text-xs tracking-[0.14em] text-accent mb-3">
              {offering.title}
            </h3>
            <p className="font-body text-[clamp(11px,0.95vw,13px)] text-secondary-light leading-[1.65] mb-4">
              {offering.description}
            </p>
            <button className="font-mono text-xs tracking-[0.12em] text-primary-light link-hover underline underline-offset-4">
              {offering.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
