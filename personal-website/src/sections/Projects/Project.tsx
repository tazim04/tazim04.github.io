import "./Project.css";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

type ProjectProps = {
  project: {
    title: string;
    description: string;
    technologies: string[];
    thumbnail?: string;
    link: string;
    source?: string;
  };
};

const Project: React.FC<ProjectProps> = ({ project }) => {
  const isRepository = project.link.includes("github.com");
  const isSocial = project.link.includes("linkedin.com");
  return (
    <article className="rounded-xl border border-slate-700/70 bg-gray-800/80 p-4 sm:p-5 md:p-6 text-gray-200 flex flex-col md:flex-row gap-6">
      <a href={project.link} target="_blank" rel="noopener noreferrer"
        aria-label={`View ${project.title}`}
        className="relative flex-shrink-0 w-full md:w-1/3 self-center rounded-lg overflow-hidden group">
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={`${project.title} preview`} loading="lazy"
            className="w-full h-auto object-contain transition-opacity duration-200 group-hover:opacity-80" />
        ) : (
          <div className="aspect-video bg-gradient-to-br from-rose-500/20 to-cyan-400/20 flex items-end p-5">
            <span className="text-xl font-bold">{project.title}</span>
          </div>
        )}
        <span className="absolute top-2 right-2 rounded-full bg-slate-950/80 p-2" aria-hidden="true">
          <OpenInNewIcon fontSize="small" />
        </span>
      </a>
      <div className="min-w-0 flex-1">
        <h2 className="text-xl sm:text-2xl font-bold text-rose-500 mb-3">{project.title}</h2>
        <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-5">{project.description}</p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <li key={tech} className="font-robotoMono text-xs leading-relaxed px-2.5 py-1 rounded-md border border-slate-600/60 bg-slate-900/60 text-slate-300 max-w-full break-words">{tech}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <a className="action-link" href={project.link} target="_blank" rel="noopener noreferrer">
            {isRepository ? "Source" : isSocial ? "View project" : "Live site"}
            <OpenInNewIcon sx={{ fontSize: 15 }} aria-hidden="true" />
          </a>
          {project.source && project.source !== project.link && (
            <a className="action-link" href={project.source} target="_blank" rel="noopener noreferrer">Source <OpenInNewIcon sx={{ fontSize: 15 }} aria-hidden="true" /></a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Project;
