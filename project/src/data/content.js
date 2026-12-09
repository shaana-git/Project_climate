/* ============================================================
   content.js — ALL text and media on the page.
   Copy mirrors clidemy.com. Anything marked // REPLACE: needs
   the real value from the Clidemy team.
   ============================================================ */

export const brand = {
  name: 'CliDemy',
  logoText: 'CliDemy',
  tagline: 'Climate Education for Children',
  logoEmoji: '🌍',
  // Official CliDemy logo (also used as the browser-tab icon in index.html).
  // Tip: download it into /public/logo.png and change this to '/logo.png'
  // so the site doesn't depend on clidemy.com being up.
  logoSrc: 'https://clidemy.com/wp-content/uploads/2023/05/cropped-logo-1.png',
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
  // Background video, same file clidemy.com plays in its header.
  // Tip: copy it into /public/hero.mp4 and use '/hero.mp4' for faster loads.
  videoSrc: 'https://clidemy.com/wp-content/themes/bizberg/hero.mp4',
};

export const riya = {
  title: 'Hi! I’m Riya.',
  // Riya's intro clip (the one clidemy.com shows in this section).
  videoSrc: 'https://clidemy.com/wp-content/themes/bizberg/assets/hero.mp4',
  intro:
    'I will be your guide inside CliDemy. No boring lectures — just wild discoveries, super microbes, and the real solutions to protect our planet!',
  traits: [
    {
      icon: '🔍',
      title: 'Curious',
      color: 'sky',
      text: 'Always digging deep into “Why?” and “How?” — turning complex scientific research into everyday eureka moments!',
    },
    {
      icon: '🌿',
      title: 'Loves Nature',
      color: 'mint',
      text: 'From microscopic forest fungi to vast ocean currents, Riya treats every ecosystem as a living wonderland worth protecting.',
    },
    {
      icon: '⚡',
      title: 'Loves Science',
      color: 'butter',
      text: 'No doom-mongering — just empowering clean technology: solar photon physics, battery chemistry, and bio-recycling.',
    },
    {
      icon: '🎉',
      title: 'Learning is Fun',
      color: 'peach',
      text: 'Experience animated stories with Dr. Root, interactive 30-second quizzes, and fast-paced video shorts that stick in your mind.',
    },
    {
      icon: '🧭',
      title: 'Your Guide',
      color: 'lavender',
      text: 'Whether you are a student, teacher, or climate enthusiast, Riya is always right beside you to explain every concept!',
    },
  ],
};

export const realms = {
  title: 'Explore the Miniature Worlds of CliDemy',
  sub: 'Step into the living biomes of climate action. Each realm is a chapter in the CliDemy storybook — watch an episode, then turn the page to the next world!',
  allPlaylistsHref: 'https://www.youtube.com/@CliDemy/playlists',
  // Episode IDs and titles exactly as listed on clidemy.com.
  items: [
    {
      id: 'microbes-forest',
      title: 'Microbes Forest',
      emoji: '🦠',
      color: 'mint',
      chapter: 'Chapter 1',
      text: 'Discover how microscopic cleanup crews recycle leftover food, generate clean biogas, purify industrial wastewater, neutralize toxic chemicals, and restore oil-polluted oceans!',
      href: 'https://www.youtube.com/@CliDemy/playlists', // REPLACE: full playlist URL
      episodes: [
        { id: 'ZY0RptTTSTs', title: 'Meet the Cleanup Crew' },
        { id: 'lswdWlgmhb4', title: 'How Do Microbes Help Manage Food Waste' },
        { id: 'eHvN1d0aoRI', title: 'How Do Microbes Help Manage Human and Animal Waste' },
        { id: 'kIE5AqADOw4', title: 'How Do Microbes Help Clean Industrial Wastewater?' },
        { id: '_yKenFllMng', title: 'How Do Microbes Help Clean Toxins' },
        { id: '5FRuXrycfSM', title: 'How Do Microbes Help Clean Up Oil Spills' },
      ],
    },
    {
      id: 'solar-city',
      title: 'Solar City',
      emoji: '☀️',
      color: 'butter',
      chapter: 'Chapter 2',
      text: 'Explore the sun-powered metropolis! Discover record-breaking solar installations, why farming crops under solar panels (Agrivoltaics) saves water, and the 30,000 TWh power surge.',
      href: 'https://www.youtube.com/@CliDemy/playlists', // REPLACE: full playlist URL
      episodes: [
        { id: 'V8lT4P-3NBM', title: 'Welcome to the World of Solar Power' },
        { id: 'UWM6HbEOJCk', title: 'How fast is Solar Power Growing?' },
        { id: 'nqXwUDOwyuc', title: 'Solar Panels 101: What’s Inside a Solar Panel?' },
        { id: 'noxmkyPyX0g', title: 'Rooftop Solar vs Solar Farms: What’s the Difference?' },
      ],
    },
    {
      id: 'ev-street',
      title: 'EV Street',
      emoji: '🚗',
      color: 'sky',
      chapter: 'Chapter 3',
      text: 'Take the fast lane into zero-emission transportation! Unpack the truth about fossil fuel engine waste, how the Battery Management System (BMS) thinks, and heavy fleet solutions.',
      href: 'https://www.youtube.com/@CliDemy/playlists', // REPLACE: full playlist URL
      episodes: [
        { id: 'KUfd8R1_AHU', title: 'All about EVs | Everything You Need to Know About Electric Cars' },
        { id: 'feUTKGDW_EQ', title: 'Electric Cars vs Normal Cars: How are they different?' },
        { id: '9Uyd2uW4TI0', title: 'EV Batteries: Lithium, Charging & Cost Explained' },
        { id: 'eSzeb08txN0', title: 'What are the Different Types of Electric Vehicles?' },
        { id: 'QPrW-0R-hdo', title: '3 Surprising facts about Electric Vehicles' },
      ],
    },
  ],
};

/* Shorts Universe — titles exactly as on clidemy.com.
   clidemy.com doesn't publish the Shorts' YouTube IDs, so `id` is empty.
   Paste each Short's ID (the part after youtube.com/shorts/) into `id`
   and the card automatically switches to the real YouTube thumbnail
   and plays inline. Until then a themed illustrated cover is shown. */
export const shorts = {
  title: 'Shorts Universe',
  sub: 'Bite-sized climate revelations in 60 seconds or less. Hover to pause the reel, click to watch!',
  channelHref: 'https://www.youtube.com/@CliDemy/shorts',
  items: [
    { id: 'Si46_8vGV9I', emoji: '⚡', color: 'butter', title: 'Meet Tom & Riya | Making Energy Simple' },
    { id: 'BZBlLbwQO68', emoji: '🔋', color: 'mint', title: 'Batteries are so so useful 🔋' }, 
    { id: 'EJU-pCsqHHo', emoji: '🚴', color: 'sky', title: 'Recycling or Bicycling? 🚴 | Tom & Riya' }, 
    { id: 'DJSCscWrUaQ', emoji: '🪱', color: 'peach', title: 'Don’t hurt Earthworms 🪱 Here’s why...' }, 
    { id: 'AETZ4aKPveI', emoji: '🍌', color: 'butter', title: 'What Can a Banana Peel Do? 🍌 | Riya & Roger' }, 
    { id: '0h1BF6dIbG4', emoji: '🦠', color: 'lavender', title: 'Welcome to the Amazing World of Microbes! 🦠' }, 
    { id: 'am0hwiGDWGE', emoji: '🐋', color: 'sky', title: '🐋 Whales Are Lovable! | Fun Ocean Adventure 🌊' }, 
  ],
};

export const mission = {
  title: 'Ready to Take Real Climate Action?',
  text: 'Empowering 1 billion minds by 2030 and 3 billion by 2035 with the knowledge, skills, and tools for global regeneration.',
  cta: 'Start Your Climate Journey',
  ctaHref: '#realms',
  stats: [
    { value: '1B', label: 'minds by 2030' },
    { value: '3B', label: 'minds by 2035' },
    { value: '3', label: 'realms to explore' },
  ],
  actions: [
    { icon: '📖', title: 'Read the Realms', text: 'Open the storybook of climate worlds', href: '#realms', color: 'mint' },
    { icon: '🎬', title: 'Binge the Shorts', text: '60-second climate wins', href: '#shorts', color: 'lavender' },
    { icon: '🔔', title: 'Subscribe on YouTube', text: 'Never miss a new episode', href: 'https://www.youtube.com/@CliDemy', color: 'peach', external: true },
  ],
};

export const footer = {
  blurb:
    'CliDemy is on a mission to bring climate education, skilling, and action to 1 billion people by 2030 and 3 billion by 2035 through engaging stories, accessible data, and empowering knowledge.',
  linkGroups: [
    {
      title: 'Navigation',
      links: [
        { label: 'Home', href: '#top' },
        { label: 'Meet Riya', href: '#riya' },
        { label: 'Shorts', href: '#shorts' },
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
    {
      title: 'Watch',
      links: [
        { label: 'YouTube Channel', href: 'https://www.youtube.com/@CliDemy' },
        { label: 'All Playlists', href: 'https://www.youtube.com/@CliDemy/playlists' },
        { label: 'Shorts', href: 'https://www.youtube.com/@CliDemy/shorts' },
      ],
    },
  ],
  socials: [
    // REPLACE: confirm URLs
    { label: 'YouTube', href: 'https://www.youtube.com/@CliDemy', icon: 'youtube' },
    { label: 'Twitter', href: 'https://www.twitter.com/clidemyglobal', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/clidemy', icon: 'linkedin' },
  ],
  madeWith: 'Made with love for little learners 💚',
  copyright: '© 2026 CliDemy. All rights reserved.',
};
