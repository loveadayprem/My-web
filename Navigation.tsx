import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const menuItems = [
  { label: 'How I Hold Space', href: '#practice-section' },
  { label: 'My Journey', href: '#about-section' },
  { label: 'Ways of Being', href: '#offerings-section' },
  { label: 'Words Shared', href: '#testimonials-section' },
  { label: 'Crossing Paths', href: '#contact-section' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show navigation after scrolling past hero
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      setIsVisible(scrollY > heroHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Fixed navigation bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
        }`}
      >
        <div className="flex justify-between items-center px-[4vw] py-[2vh] bg-dark/80 backdrop-blur-sm">
          {/* Wordmark */}
          <a
            href="#hero-section"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero-section');
            }}
            className="font-mono text-xs tracking-[0.18em] text-primary-light"
          >
            LOVE ADAY PREM
          </a>

          {/* Menu button */}
          <button
            onClick={() => setIsOpen(true)}
            className="font-mono text-xs tracking-[0.14em] text-primary-light link-hover flex items-center gap-2"
          >
            <span>Menu</span>
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Full-screen menu overlay */}
      <div
        className={`fixed inset-0 z-[200] bg-dark transition-all duration-500 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-[4vh] right-[4vw] font-mono text-xs tracking-[0.14em] text-primary-light link-hover flex items-center gap-2"
        >
          <span>Close</span>
          <X className="w-4 h-4" />
        </button>

        {/* Menu items */}
        <div className="flex flex-col justify-center items-center h-full gap-[3.5vh]">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className={`font-display text-[clamp(28px,5vw,64px)] text-primary-light link-hover transition-all duration-500 ${
                isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 70 + 100}ms` }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Footer info */}
        <div className="absolute bottom-[4vh] left-[4vw] right-[4vw] flex justify-between items-center">
          <span className="font-mono text-xs tracking-[0.12em] text-secondary-light">
            hello@loveadayprem.com
          </span>
          <span className="font-mono text-xs tracking-[0.12em] text-secondary-light">
            @loveadayprem
          </span>
        </div>
      </div>
    </>
  );
}
