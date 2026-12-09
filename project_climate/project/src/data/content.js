/* ============================================================
   content.js — ALL text and media on the page.
   Copy mirrors clidemy.com. Anything marked // REPLACE: needs
   the real value from the Clidemy team.
   ============================================================ */

export const brand = {
  name: 'CliDemy',
  tagline: 'Climate Education for Children',
  logoEmoji: '🌍',
};

export const nav = {
  links: [
    { label: 'Riya', href: '#riya' },
    { label: 'Realms', href: '#realms' },
    { label: 'Shorts', href: '#shorts' },
    { label: 'Mission', href: '#mission' },
    { label: 'About Us', href: 'https://clidemy.com/about' }, // REPLACE: confirm
  ],
  cta: 'Start Learning',
  ctaHref: '#realms',
};

export const hero = {
  kicker: brand.tagline,
  title: 'Climate Education for Children',
  subtitle:
    'CliDemy is a fun, visual online platform for children to explore climate science and sustainability.',
  primaryCta: 'Explore the Realms',
  primaryHref: '#realms',
  secondaryCta: 'Watch Shorts',
  secondaryHref: '#shorts',
  shapes: ['☀️', '☁️', '🌱', '💧', '⭐'],
};

export const riya = {
  title: 'Hi! I’m Riya.',
  intro:
    'I will be your guide inside CliDemy. No boring lectures — just wild discoveries, super microbes, and the real solutions to protect our planet!',
  traits: [
    {
      icon: '🔍',
      title: 'Curious',
      text: 'Always digging deep into “Why?” and “How?” — turning complex scientific research into everyday eureka moments!',
    },
    {
      icon: '🌿',
      title: 'Loves Nature',
      text: 'From microscopic forest fungi to vast ocean currents, Riya treats every ecosystem as a living wonderland worth protecting.',
    },
    {
      icon: '⚡',
      title: 'Loves Science',
      text: 'No doom-mongering — just empowering clean technology: solar photon physics, battery chemistry, and bio-recycling.',
    },
    {
      icon: '🎉',
      title: 'Learning is Fun',
      text: 'Experience animated stories with Dr. Root, interactive 30-second quizzes, and fast-paced video shorts that stick in your mind.',
    },
    {
      icon: '🧭',
      title: 'Your Guide',
      text: 'Whether you are a student, teacher, or climate enthusiast, Riya is always right beside you to explain every concept!',
    },
  ],
};

export const realms = {
  title: 'Explore the Miniature Worlds of CliDemy',
  sub: 'Step into the living biomes of climate action. Each realm brings real science to life with animated character stories, research breakthroughs, and practical solutions. Click any realm to open all its episodes!',
  items: [
    {
      id: 'microbes-forest',
      title: 'Microbes Forest',
      emoji: '🦠',
      color: 'green',
      text: 'Discover how microscopic cleanup crews recycle leftover food, generate clean biogas, purify industrial wastewater, neutralize toxic chemicals, and restore oil-polluted oceans!',
      // REPLACE: real realm/episodes URL
      href: 'https://clidemy.com',
    },
    {
      id: 'solar-city',
      title: 'Solar City',
      emoji: '☀️',
      color: 'yellow',
      text: 'Explore the sun-powered metropolis! Discover record-breaking solar installations, why farming crops under solar panels (Agrivoltaics) saves water, and the 30,000 TWh power surge.',
      href: 'https://clidemy.com',
    },
    {
      id: 'ev-street',
      title: 'EV Street',
      emoji: '🚗',
      color: 'blue',
      text: 'Take the fast lane into zero-emission transportation! Unpack the truth about fossil fuel engine waste, how the Battery Management System (BMS) thinks, and heavy fleet solutions.',
      href: 'https://clidemy.com',
    },
  ],
};

/* Shorts Universe — titles exactly as on clidemy.com.
   Video IDs are best-effort matches from CliDemy's channel;
   // REPLACE: each with the real YouTube ID before shipping. */
export const shorts = {
  title: 'Shorts Universe',
  sub: 'Bite-sized climate revelations in 60 seconds or less. Hover to preview, click to watch!',
  channelHref: 'https://www.youtube.com/@clidemy', // REPLACE: confirm handle
  items: [
    { id: 'zy0rptttsts', title: 'Meet Tom & Riya | Making Energy Simple' },
    { id: 'lswdwlgmhb4', title: 'Batteries are so so useful 🔋' },
    { id: 'ehvn1d0aori', title: 'Recycling or Bicycling? 🚴 | Tom & Riya' },
    { id: 'kie5aqadow4', title: 'Don’t hurt Earthworms 🪱 Here’s why...' },
    { id: '_ykenfllmng', title: 'What Can a Banana Peel Do? 🍌 | Riya & Roger' },
    { id: '5fruxrycfsm', title: 'Welcome to the Amazing World of Microbes! 🦠' },
    { id: '5fruxrycfsm', title: '🐋 Whales Are Lovable! | Fun Ocean Adventure 🌊' }, // REPLACE: unique ID
  ],
};

export const mission = {
  title: 'Ready to Take Real Climate Action?',
  text: 'Empowering 1 billion minds by 2030 and 3 billion by 2035 with the knowledge, skills, and tools for global regeneration.',
  cta: 'Explore the Realms',
  ctaHref: '#realms',
};

export const footer = {
  blurb:
    'CliDemy is on a mission to bring climate education, skilling, and action to 1 billion people by 2030 and 3 billion by 2035 through engaging stories, accessible data, and empowering knowledge.',
  linkGroups: [
    {
      title: 'Navigation',
      links: [
        { label: 'Home', href: '#top' },
        { label: 'About Us', href: 'https://clidemy.com/about' }, // REPLACE: confirm
      ],
    },
    {
      title: 'Video Realms',
      links: [
        { label: 'Microbes Forest', href: '#realms' },
        { label: 'Solar City', href: '#realms' },
        { label: 'EV Street', href: '#realms' },
      ],
    },
  ],
  socials: [
    // REPLACE: confirm URLs
    { label: 'YouTube', href: 'https://www.youtube.com/@clidemy', icon: 'youtube' },
    { label: 'Twitter', href: 'https://www.twitter.com/clidemyglobal', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/clidemy', icon: 'linkedin' },
  ],
  madeWith: 'Made with love for little learners 💚',
  copyright: '© 2026 CliDemy. All rights reserved.',
};
