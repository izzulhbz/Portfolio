import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectDetail from './ProjectDetail';

const SPRING = { type: 'spring', stiffness: 260, damping: 32 };

// Space left after the last card, so it doesn't touch the edge of the window.
const END_GAP = 24;

/**
 * A row of project cards you can drag sideways, or move with the arrow
 * buttons and arrow keys. It always settles with a card lined up on the left.
 * Clicking a card grows it into a panel with the full details.
 */
export default function ProjectSlider({ projects }) {
  const wrapperRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const [bleed, setBleed] = useState(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const [stops, setStops] = useState([0]);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const dragDistance = useRef(0);

  // The cards start in line with the page content on the left but run out to
  // the right edge of the window, so measure how far past the column that is.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const measure = () => {
      const windowRight = document.documentElement.clientWidth;
      setBleed(Math.max(0, windowRight - wrapper.getBoundingClientRect().right));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrapper);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Work out how far the track can move and where each card should stop.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const measure = () => {
      const last = track.lastElementChild;
      const contentWidth = last ? last.offsetLeft + last.offsetWidth + END_GAP : 0;
      const max = Math.max(0, contentWidth - viewport.clientWidth);
      const cardStops = [...track.children].map((card) => Math.min(card.offsetLeft, max));
      // Several cards can share the last stop once the end is visible.
      setStops([...new Set(cardStops)]);
      setMaxDrag(max);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [projects.length]);

  const goTo = useCallback(
    (i) => {
      const next = Math.max(0, Math.min(stops.length - 1, i));
      setActive(next);
      animate(x, -stops[next], SPRING);
    },
    [stops, x],
  );

  // Keep the current card in place when the window is resized.
  useEffect(() => {
    goTo(Math.min(active, stops.length - 1));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops]);

  const closeDetail = useCallback(() => {
    const index = openIndex;
    setOpenIndex(null);
    // Put keyboard focus back on the card that was opened.
    requestAnimationFrame(() => trackRef.current?.children[index]?.querySelector('article')?.focus({ preventScroll: true }));
  }, [openIndex]);

  const handleDragEnd = (_, info) => {
    // Throw it: the faster the flick, the further it travels before snapping.
    const projected = -x.get() - info.velocity.x * 0.25;
    let nearest = 0;
    stops.forEach((stop, i) => {
      if (Math.abs(stop - projected) < Math.abs(stops[nearest] - projected)) nearest = i;
    });
    goTo(nearest);
  };

  const progress = useTransform(x, (v) => (maxDrag ? Math.min(1, Math.max(0, -v / maxDrag)) : 1));
  const canDrag = maxDrag > 0;

  return (
    <div ref={wrapperRef}>
      {/* Controls */}
      <div className="mb-6 flex items-center justify-between gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink/50 tabular-nums">
          <span className="text-ink">{String(Math.min(active + 1, projects.length)).padStart(2, '0')}</span>
          {' / '}
          {String(projects.length).padStart(2, '0')}
        </p>
        {canDrag && (
          <div className="flex gap-2">
            <SliderButton label="Previous project" onClick={() => goTo(active - 1)} disabled={active === 0}>
              <ArrowLeft className="h-4 w-4" />
            </SliderButton>
            <SliderButton label="Next project" onClick={() => goTo(active + 1)} disabled={active >= stops.length - 1}>
              <ArrowRight className="h-4 w-4" />
            </SliderButton>
          </div>
        )}
      </div>

      {/* Cards */}
      <div
        ref={viewportRef}
        style={{ marginRight: -bleed }}
        tabIndex={canDrag ? 0 : undefined}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
        }}
        className="overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
      >
        <motion.ul
          ref={trackRef}
          style={{ x }}
          drag={canDrag ? 'x' : false}
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragStart={() => { dragDistance.current = 0; }}
          onDrag={(_, info) => { dragDistance.current = Math.abs(info.offset.x); }}
          onDragEnd={handleDragEnd}
          // A drag that ends on a card or link shouldn't open it.
          onClickCapture={(e) => {
            if (dragDistance.current > 6) {
              e.preventDefault();
              e.stopPropagation();
            }
            dragDistance.current = 0;
          }}
          // relative: card offsets are then measured from the track itself
          className={`relative flex gap-5 ${canDrag ? 'cursor-grab active:cursor-grabbing' : ''} touch-pan-y select-none`}
        >
          {projects.map((project, i) => (
            <li key={project.title + i} className="w-[78vw] shrink-0 sm:w-[340px] lg:w-[380px]">
              <ProjectCard
                project={project}
                index={i}
                hidden={openIndex === i}
                onOpen={() => setOpenIndex(i)}
              />
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Progress */}
      {canDrag && (
        <div aria-hidden className="mt-8 h-px w-full bg-ink/10">
          <motion.div className="h-px origin-left bg-primary" style={{ scaleX: progress }} />
        </div>
      )}

      {/* Rendered on <body> so the page's transforms don't trap the fixed overlay */}
      {createPortal(
        <AnimatePresence>
          {openIndex !== null && (
            <ProjectDetail
              key={openIndex}
              project={projects[openIndex]}
              index={openIndex}
              onClose={closeDetail}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

function SliderButton({ label, onClick, disabled, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-primary hover:bg-primary hover:text-paper disabled:pointer-events-none disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      {children}
    </button>
  );
}
