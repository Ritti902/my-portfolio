import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Home',
      href: getPermalink('/#hero'),
    },
    {
      text: 'About',
      href: getPermalink('/#about'),
    },
    {
      text: 'Resume',
      href: getPermalink('/#resume'),
    },
    {
      text: 'Skills',
      href: getPermalink('/#skills'),
    },
    {
      text: 'Projects',
      href: getPermalink('/#portfolio'),
    },
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
  ],
  actions: [{ text: 'GitHub', href: 'https://github.com/Ritti902', target: '_blank', icon: 'tabler:brand-github' }],
};

export const footerData = {
  links: [
    {
      title: 'Portfolio',
      links: [
        { text: 'About', href: getPermalink('/#about') },
        { text: 'Resume', href: getPermalink('/resume') },
        { text: 'Skills', href: getPermalink('/#skills') },
        { text: 'Projects', href: getPermalink('/#portfolio') },
      ],
    },
    {
      title: 'Data & BI',
      links: [
        {
          text: 'Restaurant Analytics',
          href: 'https://github.com/Ritti902/Restaurant-analytics-insights',
        },
        {
          text: 'Retail Sales Analytics',
          href: 'https://github.com/Ritti902/Retail-Sales-Analytics',
        },
        {
          text: 'SpendSync',
          href: 'https://github.com/Ritti902/SpendSync',
        },
        {
          text: 'Blood Donation',
          href: 'https://github.com/Ritti902/Blood-Donation',
        },
      ],
    },
    {
      title: 'AI & Vision',
      links: [
        {
          text: 'DreamScape AI',
          href: 'https://github.com/Ritti902/Dream-Scape-AI',
        },
        {
          text: 'Emotion Detection',
          href: 'https://github.com/Ritti902/Emotion-Detection',
        },
        {
          text: 'Deepfake Detection',
          href: 'https://github.com/Ritti902/Deepfake-Video-Detection',
        },
        {
          text: 'Hand Gesture',
          href: 'https://github.com/Ritti902/Hand-Gesture',
        },
        {
          text: 'Smart Attendance',
          href: 'https://github.com/Ritti902/Smart-attendance-',
        },
      ],
    },
    {
      title: 'Connect',
      links: [
        { text: 'View Resume', href: getPermalink('/resume') },
        { text: 'GitHub', href: 'https://github.com/Ritti902' },
        { text: 'Email', href: 'mailto:ritikachawla2006@gmail.com' },
        { text: 'Contact Page', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/Ritti902' },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:ritikachawla2006@gmail.com' },
    { ariaLabel: 'Resume', icon: 'tabler:file-text', href: getPermalink('/resume') },
  ],
  footNote: `
    © 2026 <a class="text-blue-600 underline dark:text-muted" href="https://github.com/Ritti902">Ritika Chawla</a> · Rajasthan, India. All rights reserved.
  `,
};
