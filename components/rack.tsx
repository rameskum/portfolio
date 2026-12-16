import { Mug, PatchPanel, Sheet, UnitArt, Vent } from '@/components/rack-drawings';
import { projects, site, socials } from '@/lib/content';
import type { DrawingKey } from '@/lib/drawings';
import { profile } from '@/lib/profile';
import { resumePages } from '@/lib/resume';

// Server component with no client script. Each unit is a <details>; the shared
// `name` keeps one open at a time. A panel's id sits inside its <details>, so
// the browser opens it when the address carries that fragment.
function Unit({ id, label, drawing, children }: {
  id: string;
  label: string;
  drawing: DrawingKey | 'resume';
  children: React.ReactNode;
}) {
  return (
    <details className="rk-item" name="rack">
      <summary>
        <span className="rk-u">
          <UnitArt drawing={drawing} />
          <span className="rk-label">{label}</span>
        </span>
        {/* Drawn over the panel's title bar. It is part of the summary, so
            pressing it closes the panel without any script. */}
        <span className="rk-x" aria-hidden="true">[x]</span>
      </summary>
      <div className="rk-pan" id={id}>
        <h2 className="rk-ph">{label}</h2>
        {children}
      </div>
    </details>
  );
}

export function Rack() {
  const pages = resumePages();
  return (
    <main className="rk">
      <div className="rk-page">
        <div className="rk-intro">
          <h1 className="rk-nm">{profile.name}</h1>
          <p className="rk-ti">{profile.jobTitle}</p>
          <p className="rk-hint">{site.hint}</p>
          <nav className="rk-links" aria-label="Links">
            {socials.map((link) => (
              <a key={link.id} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>

        <div className="rk-left">
          <div className="rk-top">
            <Sheet />
            <Mug />
          </div>
          <div className="rk-case">
            <Unit id="resume" label={site.resumeLabel} drawing="resume">
              {/* Focusable so the keyboard can scroll the pages. */}
              <div className="rk-pb" tabIndex={0}>
                <p className="rk-dl">
                  <a className="rk-go" href={site.resumePath} download="Ramesh-Kumar-Resume.pdf">
                    {site.downloadLabel}
                  </a>
                </p>
                {pages.map((page, i) => (
                  <img
                    key={page.src}
                    src={page.src}
                    width={page.width}
                    height={page.height}
                    alt={`Resume of ${profile.name}, page ${i + 1} of ${pages.length}`}
                    loading="lazy"
                  />
                ))}
              </div>
            </Unit>
            <PatchPanel />
            {projects.map((project) => (
              <Unit key={project.id} id={project.id} label={project.label} drawing={project.drawing}>
                <div className="rk-pb">
                  <p className="rk-fact">{project.fact}</p>
                  <h3 className="rk-name">{project.name}</h3>
                  <p className="rk-kind">{project.kind}, {project.years}</p>
                  <p className="rk-text">{project.text}</p>
                  <p className="rk-stack">{project.stack}</p>
                  {project.link && (
                    <a className="rk-go" href={project.link.href}>{project.link.label}</a>
                  )}
                </div>
              </Unit>
            ))}
            <Vent />
          </div>
          <div className="rk-feet" />
        </div>
      </div>
    </main>
  );
}
