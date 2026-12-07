import { motion } from 'framer-motion';
import { MetaRow, ProjectImage, ProjectLinks, StackTags } from './parts';
import { EXPAND } from './transitions';

/** One card in the slider. Clicking it opens ProjectDetail. */
export default function ProjectCard({ project, index, hidden, onOpen }) {
  return (
    <motion.article
      layoutId={`project-${index}`}
      transition={EXPAND}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`${project.title}: show details`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      style={{ visibility: hidden ? 'hidden' : 'visible' }}
      className="group flex h-full flex-col border border-ink/10 bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(20,22,31,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-ink/10 bg-paper">
        <ProjectImage project={project} index={index} />
        <span className="absolute right-3 top-3 bg-white/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Open +
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <MetaRow project={project} index={index} />
        <h4 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">{project.title}</h4>
        <p className="mt-2 flex-1 leading-relaxed text-ink/70">{project.summary}</p>
        <div className="mt-6">
          <StackTags stack={project.stack} />
        </div>
        <div className="mt-6 border-t border-ink/10 pt-4">
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
}
