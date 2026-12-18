'use client';

import React, { useEffect, useState } from 'react';
import {
  IconBook2,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBriefcase2,
  IconFolderCode,
  IconHome,
  IconMailSpark,
  IconUser,
} from '@tabler/icons-react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';

import { FloatingDock } from '@/components/ui/FloatingDock';
import { site } from '@/constants';

const iconClass = 'h-full w-full';

const items = [
  { title: 'Home', icon: <IconHome className={iconClass} />, href: '#top' },
  { title: 'Experience', icon: <IconBriefcase2 className={iconClass} />, href: '#experience' },
  { title: 'Work', icon: <IconFolderCode className={iconClass} />, href: '#work' },
  { title: 'Writing', icon: <IconBook2 className={iconClass} />, href: '#writing' },
  { title: 'About', icon: <IconUser className={iconClass} />, href: '#about' },
  { title: 'Get in touch', icon: <IconMailSpark className={iconClass} />, href: '#contact' },
  { title: 'GitHub', icon: <IconBrandGithub className={iconClass} />, href: site.github },
  { title: 'LinkedIn', icon: <IconBrandLinkedin className={iconClass} />, href: site.linkedin },
];

const compactTitles = ['Home', 'Work', 'Writing', 'Get in touch', 'GitHub'];
const compactItems = items.filter((item) => compactTitles.includes(item.title));

/** The dock hides while scrolling down, and comes back on scroll up or when the pointer reaches the top. */
export const FloatingNavbar = () => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [pointerAtTop, setPointerAtTop] = useState(false);

  useEffect(() => {
    const onMouseMove = (event: MouseEvent) => {
      const inMiddle = event.clientX >= window.innerWidth * 0.3 && event.clientX <= window.innerWidth * 0.7;
      setPointerAtTop(event.clientY <= 90 && inMiddle);
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setVisible(current < 120 || current < previous);
  });

  const shown = visible || pointerAtTop;

  return (
    <motion.nav
      aria-label="Primary"
      className="fixed left-1/2 top-5 z-40"
      style={{ x: '-50%' }}
      initial={false}
      animate={{ y: shown ? 0 : -120 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onFocusCapture={() => setVisible(true)}
    >
      <FloatingDock items={items} className="hidden md:flex" />
      <FloatingDock items={compactItems} className="flex md:hidden" />
    </motion.nav>
  );
};
