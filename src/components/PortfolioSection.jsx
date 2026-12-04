import { useEffect, useMemo, useRef, useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, ExternalLink, Image as ImageIcon, Mail, Monitor, X } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'website', label: 'Websites' },
  { id: 'email', label: 'Email Templates' },
  { id: 'graphic', label: 'Graphics/UI/UX' },
];

const GAP = 24;
const ASPECT_RATIO = 777 / 1197;

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Measure grid width for exact Isotope-style animated positioning
  const gridRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const lastPositionsRef = useRef({});

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const updateWidth = () => setContainerWidth(el.clientWidth);
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout = useMemo(() => {
    const width = containerWidth || 960;
    const cols = width >= 900 ? 3 : width >= 540 ? 2 : 1;
    const cardWidth = (width - GAP * (cols - 1)) / cols;
    const cardHeight = cardWidth * ASPECT_RATIO;

    let visibleCount = 0;
    const positions = {};

    PORTFOLIO_ITEMS.forEach((item, idx) => {
      const isVisible = activeFilter === 'all' || item.category === activeFilter;
      if (isVisible) {
        const col = visibleCount % cols;
        const row = Math.floor(visibleCount / cols);
        const x = col * (cardWidth + GAP);
        const y = row * (cardHeight + GAP);
        positions[item.id] = { x, y, visible: true };
        lastPositionsRef.current[item.id] = { x, y };
        visibleCount += 1;
      } else {
        const fallbackCol = idx % cols;
        const fallbackRow = Math.floor(idx / cols);
        const prev = lastPositionsRef.current[item.id] || {
          x: fallbackCol * (cardWidth + GAP),
          y: fallbackRow * (cardHeight + GAP),
        };
        positions[item.id] = { x: prev.x, y: prev.y, visible: false };
      }
    });

    const rows = Math.ceil(visibleCount / cols);
    const totalHeight = rows > 0 ? rows * cardHeight + (rows - 1) * GAP : 0;

    return { cardWidth, cardHeight, positions, totalHeight };
  }, [activeFilter, containerWidth]);

  const graphicItems = PORTFOLIO_ITEMS.filter((item) => item.isLightbox);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setLightboxIndex(null);
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % graphicItems.length);
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + graphicItems.length) % graphicItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, graphicItems.length]);

  const handleCardClick = (item) => {
    if (item.isLightbox) {
      const idx = graphicItems.findIndex((g) => g.id === item.id);
      setLightboxIndex(idx >= 0 ? idx : 0);
    } else {
      setSelectedProject(item);
    }
  };

  return (
    <section className="h-full w-full overflow-y-auto bg-[#2c2d2f] custom-scroll">
      <div className="mx-auto max-w-[1040px] px-6 sm:px-10 py-12">
        {/* Page Heading */}
        <div className="mb-10 flex items-center justify-between border-b border-dashed border-white/20 pb-3">
          <h2 className="text-[32px] sm:text-[36px] font-bold tracking-[1.5px]" style={{ color: 'var(--accent)' }}>
            Portfolio.
          </h2>
          <Briefcase className="w-9 h-9" style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
        </div>

        {/* Filter Bar */}
        <div className="mb-10 flex justify-center">
          <ul className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-dashed border-white/20 p-1">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <li key={filter.id}>
                  <button
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-full px-5 py-1.5 text-[14px] font-medium transition-all cursor-pointer ${
                      active ? 'text-[#17181B] font-semibold' : 'text-[#e1e1e1] hover:text-white'
                    }`}
                    style={active ? { backgroundColor: 'var(--accent)' } : undefined}
                  >
                    {filter.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Portfolio Grid (Exact Isotope scale + skew + smooth position gliding) */}
        <div
          ref={gridRef}
          className="relative w-full mb-8"
          style={{
            height: `${layout.totalHeight}px`,
            transition: 'height 500ms ease',
          }}
        >
          {PORTFOLIO_ITEMS.map((item) => {
            const pos = layout.positions[item.id];
            const isVisible = pos?.visible;
            return (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: `${layout.cardWidth}px`,
                  height: `${layout.cardHeight}px`,
                  transform: isVisible
                    ? `translate3d(${pos.x}px, ${pos.y}px, 0) scale(1) skew(0deg)`
                    : `translate3d(${pos.x}px, ${pos.y}px, 0) scale(0.2) skew(30deg)`,
                  opacity: isVisible ? 1 : 0,
                  pointerEvents: isVisible ? 'auto' : 'none',
                  zIndex: isVisible ? 2 : 1,
                  transition:
                    'transform 500ms cubic-bezier(0.25, 0.8, 0.25, 1), opacity 500ms ease',
                  willChange: 'transform, opacity',
                }}
              >
                <button
                  type="button"
                  tabIndex={isVisible ? 0 : -1}
                  onClick={() => handleCardClick(item)}
                  className="group relative block h-full w-full overflow-hidden rounded-lg bg-[#17181B] text-left shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  <img
                    src={item.thumb}
                    alt={item.title}
                    width="720"
                    height="467"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Hover Accent Overlay */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-95"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                      <h4 className="text-[20px] font-bold text-white leading-snug">{item.title}</h4>
                      <p className="mt-1 text-[14px] font-medium text-white/90">{item.subtitle}</p>
                    </div>

                    <div className="flex justify-end text-white/90">
                      {item.category === 'website' && <Monitor className="w-6 h-6" />}
                      {item.category === 'email' && <Mail className="w-6 h-6" />}
                      {item.category === 'graphic' && <ImageIcon className="w-6 h-6" />}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal (Websites & Email Templates) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#1e1f22]/98 overflow-y-auto custom-scroll animate-modal-in"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          {/* Sticky Close Bar */}
          <div className="sticky top-0 z-10 flex items-center justify-end bg-[#17181B]/95 px-6 py-4 border-b border-white/10 backdrop-blur">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[var(--accent)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-[960px] px-6 py-10">
            <div className="text-center mb-10">
              <h1 className="text-[32px] sm:text-[40px] font-bold text-white mb-4">
                {selectedProject.title}
              </h1>
              <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-[#cccccc] mb-6">
                {selectedProject.description}
              </p>

              <ul className="flex flex-wrap items-center justify-center gap-6 text-[14px]">
                {selectedProject.client && (
                  <li>
                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                      Client:{' '}
                    </span>
                    <span className="text-[#e1e1e1]">{selectedProject.client}</span>
                  </li>
                )}
                {selectedProject.websiteUrl && (
                  <li>
                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                      Website:{' '}
                    </span>
                    <a
                      href={selectedProject.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-white underline decoration-white/40 hover:decoration-[var(--accent)]"
                    >
                      {selectedProject.websiteLabel}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </li>
                )}
                <li>
                  <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                    Category:{' '}
                  </span>
                  <span className="text-[#e1e1e1] capitalize">{selectedProject.subtitle}</span>
                </li>
              </ul>
            </div>

            {/* Email Template Iframe Preview */}
            {selectedProject.iframeUrl && (
              <div className="overflow-hidden rounded-lg border border-white/10 bg-white shadow-xl">
                <iframe
                  src={selectedProject.iframeUrl}
                  title={selectedProject.title}
                  loading="lazy"
                  className="h-[75vh] w-full border-0"
                />
              </div>
            )}

            {/* Full-Page Optimized Screenshots */}
            {selectedProject.images && (
              <div className="space-y-8">
                {selectedProject.images.map((imgSrc, idx) => (
                  <div key={imgSrc} className="overflow-hidden rounded-lg border border-white/10 bg-[#17181B] shadow-xl">
                    <img
                      src={imgSrc}
                      alt={`${selectedProject.title} preview ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto block max-w-full h-auto"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lightbox Modal (Graphics / UI / UX) */}
      {lightboxIndex !== null && graphicItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 animate-modal-in"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[var(--accent)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev - 1 + graphicItems.length) % graphicItems.length);
            }}
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[var(--accent)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-h-[85vh] max-w-4xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={graphicItems[lightboxIndex].thumb}
              alt={graphicItems[lightboxIndex].title}
              className="max-h-[75vh] w-auto rounded-lg object-contain shadow-2xl mx-auto"
            />
            <p className="mt-3 text-[16px] font-semibold text-white">
              {graphicItems[lightboxIndex].title} —{' '}
              <span className="font-normal text-[#ccc]">{graphicItems[lightboxIndex].subtitle}</span>
            </p>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev + 1) % graphicItems.length);
            }}
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[var(--accent)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
