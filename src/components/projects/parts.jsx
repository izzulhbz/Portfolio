import { ArrowUpRight, Lock } from 'lucide-react';

const GRID_BG = {
  backgroundImage:
    'linear-gradient(to right, rgba(23,52,194,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,52,194,0.08) 1px, transparent 1px)',
  backgroundSize: '28px 28px',
};

const projectNumber = (index) => String(index + 1).padStart(2, '0');

/** Screenshot, or a graph-paper placeholder with the project number. */
export function ProjectImage({ project, index, large = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt=""
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  return (
    <div aria-hidden className="grid h-full w-full place-items-center" style={GRID_BG}>
      <span
        className={`font-extrabold tracking-[-0.05em] text-primary/15 transition-colors duration-300 group-hover:text-primary/25 ${
          large ? 'text-8xl md:text-9xl' : 'text-7xl'
        }`}
      >
        {projectNumber(index)}
      </span>
    </div>
  );
}

export function MetaRow({ project, index }) {
  return (
    <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">
      <span className="whitespace-nowrap">
        <span className="text-primary">{projectNumber(index)}</span>
        {project.year && <> / {project.year}</>}
      </span>
      {project.role && <span className="truncate">{project.role}</span>}
    </div>
  );
}

export function StackTags({ stack }) {
  if (!stack?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li key={tech} className="border border-ink/15 px-2 py-1 font-mono text-[11px] text-ink/70">
          {tech}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
      {project.live && <CardLink href={project.live}>Live</CardLink>}
      {project.code && <CardLink href={project.code}>Code</CardLink>}
      {project.private && (
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">
          <Lock className="h-3.5 w-3.5" aria-hidden />
          Private · {project.private}
        </span>
      )}
    </div>
  );
}

function CardLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      // Opening a link shouldn't also open the expanded card.
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      className="group/link inline-flex items-center gap-1 transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm"
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </a>
  );
}
