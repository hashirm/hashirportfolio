import { useEffect, useRef, useState } from 'react';
import { Quote, User } from 'lucide-react';
import { PERSONAL_INFO, TESTIMONIALS } from '../data/portfolioData';

export default function AboutSection() {
  const [perView, setPerView] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= 1000 ? 2 : 1
  );
  // Clone first `perView` items at the end for seamless infinite forward loop
  const slides = [...TESTIMONIALS, ...TESTIMONIALS.slice(0, perView)];
  const [index, setIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [paused, setPaused] = useState(false);

  // Drag / swipe support
  const dragStartX = useRef(null);
  const [dragOffset, setDragOffset] = useState(0);

  useEffect(() => {
    const onResize = () => {
      const nextPerView = window.innerWidth >= 1000 ? 2 : 1;
      setPerView(nextPerView);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Autoplay every 4.5s (pauses on hover or while dragging)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setWithTransition(true);
      setIndex((prev) => (prev >= TESTIMONIALS.length ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  // Seamless jump back from cloned slide to real index 0 without visible jump
  const handleTransitionEnd = () => {
    if (index >= TESTIMONIALS.length) {
      setWithTransition(false);
      setIndex(0);
    }
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
    setPaused(true);
    setWithTransition(false);
  };

  const handlePointerMove = (e) => {
    if (dragStartX.current === null) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handlePointerUp = () => {
    if (dragStartX.current === null) return;
    const delta = dragOffset;
    dragStartX.current = null;
    setDragOffset(0);
    setWithTransition(true);

    if (delta < -50) {
      setIndex((prev) => (prev >= TESTIMONIALS.length ? 0 : prev + 1));
    } else if (delta > 50) {
      if (index === 0) {
        setWithTransition(false);
        setIndex(TESTIMONIALS.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setWithTransition(true);
            setIndex(TESTIMONIALS.length - 1);
          });
        });
      } else {
        setIndex((prev) => prev - 1);
      }
    }
    setPaused(false);
  };

  const slideWidthPercent = 100 / perView;

  return (
    <section className="h-full w-full overflow-y-auto bg-[#2c2d2f] custom-scroll">
      <div className="mx-auto max-w-[1040px] px-6 sm:px-10 py-12">
        {/* Page Heading */}
        <div className="mb-12 flex items-center justify-between border-b border-dashed border-white/20 pb-3">
          <h2 className="text-[32px] sm:text-[36px] font-bold tracking-[1.5px]" style={{ color: 'var(--accent)' }}>
            About Me
          </h2>
          <User className="w-9 h-9" style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
        </div>

        {/* Bio + Personal Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-8">
            <p className="text-[16px] leading-[1.75] text-[#e1e1e1]">
              Versatile Full-Stack Web Developer, Front-End Developer, and Graphic Designer with 5+ years of experience
              building responsive websites and web applications across diverse industries. Skilled in React.js, Next.js,
              JavaScript, HTML, CSS, and Tailwind CSS, with backend expertise in Node.js, Express.js, REST API development,
              and MongoDB. Experienced in database integration, developing dynamic web applications, and transforming Figma
              designs into pixel-perfect interfaces. Passionate about delivering scalable, efficient, and visually appealing
              digital solutions.
            </p>

            <div className="mt-7 w-[180px]">
              <img
                src="./img/signature.png"
                alt="Muhammad Hashir signature"
                loading="lazy"
                decoding="async"
                className="w-full h-auto opacity-90"
              />
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="mb-5 text-[22px] font-bold text-white">Personal Information</h3>
            <ul className="space-y-3.5 text-[15px]">
              {PERSONAL_INFO.map(({ title, value }) => (
                <li key={title} className="leading-snug">
                  <span
                    className="mr-2 font-serif font-bold tracking-[0.5px] text-white border-b-2 pb-0.5"
                    style={{ borderColor: 'var(--accent)' }}
                  >
                    {title}
                  </span>
                  <span className="text-[#d4d4d4]">: {value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="./resume/Muhammad-Hashir-Frontend-Engineer.pdf"
                target="_blank"
                rel="noreferrer"
                download
                className="btn-watson"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel (OwlCarousel-style smooth infinite horizontal slider) */}
        <div className="mb-8">
          <div className="mb-10 text-center">
            <h3 className="watson-subheading">Testimonials</h3>
          </div>

          <div
            className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              if (dragStartX.current !== null) handlePointerUp();
              setPaused(false);
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          >
            <div
              className="flex"
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(calc(-${index * slideWidthPercent}% + ${dragOffset}px), 0, 0)`,
                transition: withTransition
                  ? 'transform 500ms cubic-bezier(0.25, 0.8, 0.25, 1)'
                  : 'none',
              }}
            >
              {slides.map((item, i) => (
                <div
                  key={`${item.name}-${i}`}
                  className="shrink-0 px-3.5"
                  style={{ width: `${slideWidthPercent}%` }}
                >
                  <div className="flex h-full flex-col">
                    <div className="relative flex-1 rounded-tl-[40px] rounded-br-[40px] bg-[#17181B] p-6 pl-14 shadow-md">
                      <Quote
                        className="absolute top-6 left-4 w-7 h-7 opacity-80"
                        style={{ color: 'var(--accent)' }}
                      />
                      <p className="text-[14px] leading-relaxed text-[#d8d8d8] italic">
                        {item.quote}
                      </p>
                    </div>

                    <div className="mt-5 ml-5 flex items-center gap-4">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        width="56"
                        height="56"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="h-14 w-14 rounded-tl-[16px] rounded-br-[16px] object-cover border border-white/10"
                      />
                      <div>
                        <h4 className="text-[17px] font-semibold text-white">{item.name}</h4>
                        <p className="text-[13px] text-[#9e9e9e]">{item.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
