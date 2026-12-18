import React from 'react';

import { Accent } from '@/components/ui/Accent';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { community, education, learning, nowItems } from '@/constants';

const Label = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">{children}</h3>
);

export const About = () => (
  <section id="about" className="border-t border-line py-24 md:py-36">
    <Container>
      <SectionHeading
        index="06"
        label="about"
        title={
          <>
            Systems, all the way <Accent>down</Accent>.
          </>
        }
      />
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal className="space-y-6 text-pretty text-lg leading-relaxed text-fg-muted">
          <p>
            I like knowing what happens underneath: how a kernel handles a page fault, how a database decides which
            index to use, how a queue keeps slow work away from the people waiting on a response. Most of my work sits
            in the backend: APIs, data models, background jobs and the servers they run on.
          </p>
          <p>
            I studied Computer Science at Ain Shams University and now teach at the German University in Cairo. Teaching
            keeps my fundamentals honest. Building keeps them useful.
          </p>
          <p>
            When something breaks in production I want to know <span className="text-fg">why</span>, not just how to
            make it stop. That habit is how a production server&apos;s average load dropped from around 6 to around 3.5,
            and how a partitioning experiment turned into a lesson about what a partition key costs on writes.
          </p>
        </Reveal>

        <div className="space-y-10">
          <Reveal delay={0.05}>
            <Label>Now</Label>
            <ul className="mt-4 space-y-3">
              {nowItems.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-fg">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <Label>Education</Label>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-[15px] text-fg">
                {education.degree}, {education.school}
              </p>
              <p className="font-mono text-xs text-fg-faint">
                {education.period} · {education.detail}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <Label>Courses I&apos;ve finished</Label>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {learning.map((course) => (
                <li key={course.title} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <span className="text-[15px] text-fg">{course.title}</span>
                  <span className="font-mono text-xs text-fg-faint">{course.source}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <Label>Community</Label>
            <p className="mt-4 text-[15px] text-fg">{community.title}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">{community.detail}</p>
          </Reveal>
        </div>
      </div>
    </Container>
  </section>
);
