import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MetaRow, ProjectImage, ProjectLinks, StackTags } from './parts';
import { EXPAND } from './transitions';

/** The card grown into a full panel over the page. */
export default function ProjectDetail({ project, index, onClose }) {
  const closeRef = useRef(null);
  const details = Array.isArray(project.details)
    ? project.details
    : project.details
      ? [project.details]
      : [];

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    // Stop the page behind from scrolling, without the layout jumping.
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [onClose]);

  const fadeIn = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.35 } },
    exit: { opacity: 0, transition: { duration: 0.1 } },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.article
        layoutId={`project-${index}`}
        transition={EXPAND}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-${index}-title`}
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden border border-ink/10 bg-white shadow-[0_40px_80px_-30px_rgba(20,22,31,0.5)]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-primary hover:bg-primary hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="overflow-y-auto">
          <div className="relative aspect-[16/8] overflow-hidden border-b border-ink/10 bg-paper">
            <ProjectImage project={project} index={index} large />
          </div>

          <motion.div {...fadeIn} className="p-6 sm:p-10">
            <MetaRow project={project} index={index} />
            <h4
              id={`project-${index}-title`}
              className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.05]"
            >
              {project.title}
              <span className="text-primary">.</span>
            </h4>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">{project.summary}</p>

            {details.length > 0 && (
              <div className="mt-8 space-y-4 border-t border-ink/10 pt-8 leading-relaxed text-ink/80">
                {details.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}

            {project.stack?.length > 0 && (
              <div className="mt-8">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">Built with</p>
                <StackTags stack={project.stack} />
              </div>
            )}

            <div className="mt-8 border-t border-ink/10 pt-5">
              <ProjectLinks project={project} />
            </div>
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}
