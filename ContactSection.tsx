import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Instagram, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const contactBlocksRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Flowing section animations
      gsap.fromTo(
        headlineRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          }
        }
      );

      const contactBlocks = contactBlocksRef.current?.querySelectorAll('.contact-block');
      if (contactBlocks) {
        gsap.fromTo(
          contactBlocks,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              end: 'top 50%',
              scrub: true,
            }
          }
        );
      }

      gsap.fromTo(
        footerRef.current,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'top 45%',
            scrub: true,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact-section"
      className="relative bg-dark min-h-screen z-[70] py-[8vh] px-[4vw]"
    >
      {/* Organic blob decoration */}
      <div 
        className="organic-blob bg-accent"
        style={{ 
          width: '25vw', 
          height: '25vw', 
          right: '-5vw', 
          top: '10vh' 
        }} 
      />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="font-display text-[clamp(44px,6vw,96px)] text-primary-light mb-[8vh]"
      >
        CROSSING PATHS
      </h2>

      {/* Contact blocks */}
      <div
        ref={contactBlocksRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-[4vw] mb-[12vh]"
      >
        <div className="contact-block">
          <div className="flex items-center gap-3 mb-3">
            <Mail className="w-4 h-4 text-accent" />
            <span className="font-mono text-xs tracking-[0.14em] text-secondary-light">
              Email
            </span>
          </div>
          <a
            href="mailto:hello@loveadayprem.com"
            className="font-body text-[clamp(14px,1.2vw,16px)] text-primary-light link-hover"
          >
            hello@loveadayprem.com
          </a>
        </div>

        <div className="contact-block">
          <div className="flex items-center gap-3 mb-3">
            <Instagram className="w-4 h-4 text-accent" />
            <span className="font-mono text-xs tracking-[0.14em] text-secondary-light">
              Instagram
            </span>
          </div>
          <a
            href="https://instagram.com/loveadayprem"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[clamp(14px,1.2vw,16px)] text-primary-light link-hover"
          >
            @loveadayprem
          </a>
        </div>

        <div className="contact-block">
          <div className="flex items-center gap-3 mb-3">
            <Calendar className="w-4 h-4 text-accent" />
            <span className="font-mono text-xs tracking-[0.14em] text-secondary-light">
              Booking
            </span>
          </div>
          <a
            href="#"
            className="font-body text-[clamp(14px,1.2vw,16px)] text-primary-light link-hover"
          >
            Request a session
          </a>
        </div>
      </div>

      {/* Response time note */}
      <p className="font-body text-sm text-secondary-light mb-[8vh]">
        Response time: 2–3 business days.
      </p>

      {/* Footer */}
      <div
        ref={footerRef}
        className="absolute bottom-[4vh] left-[4vw] right-[4vw] flex justify-between items-center"
      >
        <span className="font-mono text-xs tracking-[0.12em] text-secondary-light">
          © Love Aday Prem
        </span>
        <a
          href="#"
          className="font-mono text-xs tracking-[0.12em] text-secondary-light link-hover"
        >
          Privacy
        </a>
      </div>
    </section>
  );
}
