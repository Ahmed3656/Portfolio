import React from 'react';
import { IconLock } from '@tabler/icons-react';

import { Accent } from '@/components/ui/Accent';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';
import { archivedProjects, featuredProjects, flagship, site } from '@/constants';

import { Journey } from './Journey';
import { ProjectVisual } from './ProjectVisual';

import type { FeaturedProject } from '@/constants';

const Meta = ({ index, kind }: { index: number; kind: string }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">
    <span className="text-signal">{String(index).padStart(2, '0')}</span>
    <span>{kind}</span>
  </p>
);

const BuiltWith = ({ tech }: { tech: string[] }) => (
  <div>
    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">Built with</p>
    <p className="mt-2 text-[15px] leading-relaxed text-fg">{tech.join(' · ')}</p>
  </div>
);

const Links = ({ project }: { project: FeaturedProject }) =>
  project.links.length > 0 ? (
    <div className="flex flex-wrap gap-6">
      {project.links.map((link) => (
        <ArrowLink key={link.href} href={link.href}>
          {link.label}
        </ArrowLink>
      ))}
    </div>
  ) : null;

const Flagship = () => (
  <article>
    <Reveal>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <Meta index={1} kind={flagship.kind} />
          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            <IconLock size={13} aria-hidden /> Private repository
          </span>
          <h3 className="display mt-6 text-[clamp(2.8rem,6vw,5rem)] text-fg">{flagship.title}</h3>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">{flagship.summary}</p>
          <div className="mt-8 border-t border-line pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">What I did</p>
            <ul className="mt-4 space-y-3">
              {flagship.points.map((point) => (
                <li key={point} className="flex gap-3.5 text-[15px] leading-relaxed text-fg-muted">
                  <span className="mt-[11px] h-px w-3 shrink-0 bg-signal" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 border-t border-line pt-6">
            <BuiltWith tech={flagship.tech} />
          </div>
        </div>
        {flagship.image && (
          <div className="group rounded-3xl border border-line bg-surface p-5 sm:p-8">
            <ProjectVisual
              src={flagship.image}
              alt={flagship.imageAlt ?? flagship.title}
              sizes="(min-width: 1024px) 560px, 100vw"
              aspectClassName="aspect-[1567/821]"
            />
          </div>
        )}
      </div>
    </Reveal>
  </article>
);

/** Tiny highlighter: comments, strings and keywords are enough for a short snippet. */
const CodeLine = ({ line }: { line: string }) => {
  if (line.trim().startsWith('//')) return <span className="text-fg-faint">{line}</span>;
  if (!line) return <span>&nbsp;</span>;

  const parts = line.split(/('[^']*'|\b(?:import|from|const|await)\b|\d+)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (/^'.*'$/.test(part))
          return (
            <span key={index} className="text-emerald-300">
              {part}
            </span>
          );
        if (/^(import|from|const|await)$/.test(part))
          return (
            <span key={index} className="text-signal">
              {part}
            </span>
          );
        if (/^\d+$/.test(part))
          return (
            <span key={index} className="text-sky-300">
              {part}
            </span>
          );
        return (
          <span key={index} className="text-fg">
            {part}
          </span>
        );
      })}
    </>
  );
};

const CodeCard = ({ project }: { project: FeaturedProject }) => (
  <Reveal>
    <article className="grid gap-10 rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-12">
      <div>
        <Meta index={2} kind={project.kind} />
        <h3 className="display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] text-fg">{project.title}</h3>
        <p className="mt-5 text-pretty text-[15px] leading-relaxed text-fg-muted md:text-base">{project.summary}</p>
        <div className="mt-6">
          <BuiltWith tech={project.tech} />
        </div>
        <div className="mt-7">
          <Links project={project} />
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-canvas">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] text-fg-faint">
          <span>example.ts</span>
          <span className="text-signal">$ npm i primecraft</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
          <code>
            {project.code?.split('\n').map((line, index) => (
              <span key={index} className="block">
                <CodeLine line={line} />
              </span>
            ))}
          </code>
        </pre>
      </div>
    </article>
  </Reveal>
);

const ProjectCard = ({ project, index }: { project: FeaturedProject; index: number }) => (
  <Reveal delay={(index % 2) * 0.08} className="h-full">
    <article className="group flex h-full flex-col">
      {project.image && (
        <div className="rounded-3xl border border-line bg-surface p-4 transition-colors duration-300 group-hover:border-line-strong sm:p-5">
          <ProjectVisual
            src={project.image}
            alt={project.imageAlt ?? project.title}
            sizes="(min-width: 768px) 560px, 100vw"
          />
        </div>
      )}
      <div className="mt-7 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Meta index={index + 3} kind={project.kind} />
          {project.badge && <Tag tone="signal">{project.badge}</Tag>}
        </div>
        <h3 className="display mt-4 text-[clamp(1.9rem,3.2vw,2.75rem)] text-fg">{project.title}</h3>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-fg-muted">{project.summary}</p>
        <div className="mt-5">
          <BuiltWith tech={project.tech} />
        </div>
        <div className="mt-auto pt-6">
          <Links project={project} />
        </div>
      </div>
    </article>
  </Reveal>
);

const Archive = () => (
  <Reveal className="mt-24 md:mt-32">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <h3 className="display text-[clamp(1.6rem,2.6vw,2.2rem)] text-fg">
        More <Accent>projects</Accent>
      </h3>
      <ArrowLink href={site.github}>Everything on GitHub</ArrowLink>
    </div>
    <ul className="border-t border-line">
      {archivedProjects.map((project) => (
        <li
          key={project.title}
          className="grid gap-2 border-b border-line py-5 md:grid-cols-[260px_1fr_auto] md:items-center md:gap-8"
        >
          <p className="font-medium text-fg">{project.title}</p>
          <p className="text-[15px] text-fg-muted">
            {project.description}
            <span className="ml-2 font-mono text-[11px] text-fg-faint">{project.tech.join(' · ')}</span>
          </p>
          <div className="flex gap-5">
            {project.links.map((link) => (
              <ArrowLink key={link.href} href={link.href}>
                {link.label}
              </ArrowLink>
            ))}
          </div>
        </li>
      ))}
    </ul>
  </Reveal>
);

export const Work = () => {
  const [codeProject, ...imageProjects] = featuredProjects;

  return (
    <section id="work" className="border-t border-line py-24 md:py-36">
      <Container>
        <SectionHeading
          index="03"
          label="selected work"
          title={
            <>
              Things I&apos;ve <Accent>shipped</Accent>
            </>
          }
        />
        <div className="space-y-24 md:space-y-32">
          <Flagship />
          <Journey />
          {codeProject && <CodeCard project={codeProject} />}
          <div className="grid gap-x-8 gap-y-20 md:grid-cols-2">
            {imageProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
        <Archive />
      </Container>
    </section>
  );
};
