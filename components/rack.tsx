import { MovingDog, SittingDog, SleepingDog } from '@/components/dog-drawings';
import {
  Mug,
  PatchPanel,
  Screen,
  Sheet,
  UnitArt,
  type UnitDrawing,
  Vent,
  Window,
} from '@/components/rack-drawings';
import { about, dog, projects, site, socials } from '@/lib/content';
import { profile } from '@/lib/profile';
import { resumePages } from '@/lib/resume';

// Server component with no client script. Each unit is a <details>; the shared
// `name` keeps one open at a time. A panel's id sits inside its <details>, so
// the browser opens it when the address carries that fragment.
function Unit({ id, label, drawing, children }: {
  id: string;
  label: string;
  drawing: UnitDrawing;
  children: React.ReactNode;
}) {
  return (
    <details className={`rk-item rk-item-${drawing}`} name="rack">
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
          <Window />
          <h1 className="rk-nm">{profile.name}</h1>
          <p className="rk-ti">{profile.jobTitle}</p>
          <p className="rk-hint">{site.hint}</p>
          <nav className="rk-links" aria-label="Links">
            {socials.map((link) => (
              <a key={link.id} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>

        <div className="rk-left" style={{ '--units': projects.length + 3 } as React.CSSProperties}>
          <div className="rk-top">
            <Sheet />
            <MovingDog className="rk-nap" />
            <Mug />
          </div>
          <div className="rk-case">
            <Unit id="about" label={about.label} drawing="about">
              <div className="rk-pb">
                <p className="rk-fact">{about.fact}</p>
                <p className="rk-kind">{about.place}</p>
                <p className="rk-text">{about.lead}</p>
                <dl className="rk-groups">
                  {about.groups.map((group) => (
                    <div key={group.title}>
                      <dt>{group.title}</dt>
                      <dd>{group.text}</dd>
                    </div>
                  ))}
                </dl>
                <div className="rk-show rk-dogs">
                  <SittingDog className="rk-sit" />
                  <SleepingDog className="rk-sleep" />
                </div>
              </div>
            </Unit>
            <Unit id="resume" label={site.resumeLabel} drawing="resume">
              {/* Focusable so the keyboard can scroll the pages. */}
              <div className="rk-pb" tabIndex={0}>
                <p className="rk-dl">
                  <a className="rk-go" href={site.resumePath} download="Ramesh-Kumar-Resume.pdf">
                    {site.downloadLabel}
                  </a>
                  <a className="rk-go rk-text-link" href="/resume">
                    {site.textLabel}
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
                  {project.links && (
                    <p className="rk-goes">
                      {project.links.map((link) => (
                        <a key={link.href} className="rk-go" href={link.href}>{link.label}</a>
                      ))}
                    </p>
                  )}
                  <ol className="rk-flow">
                    {project.flow.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p className="rk-with">Built with</p>
                  <ul className="rk-chips">
                    {project.stack.split(', ').map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                  <div className="rk-show">
                    <Screen drawing={project.drawing} />
                  </div>
                </div>
              </Unit>
            ))}
            <Unit id="dog" label={dog.label} drawing="dog">
              <div className="rk-pb">
                <p className="rk-fact">{dog.name}</p>
                <p className="rk-kind">{dog.kind}</p>
                <p className="rk-text">{dog.text}</p>
                <div className="rk-show rk-dogs">
                  <SleepingDog className="rk-sleep" />
                  <figure>
                    <SittingDog className="rk-sit" />
                    <figcaption>{dog.caption}</figcaption>
                  </figure>
                </div>
              </div>
            </Unit>
            <Vent />
          </div>
          <div className="rk-feet" />
        </div>

        <div className="rk-bed">
          <MovingDog className="rk-sleep" />
        </div>
      </div>
    </main>
  );
}
