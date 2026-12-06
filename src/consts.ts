export const SITE_TITLE = 'Sabrina Reguyal';
export const SITE_DESCRIPTION = 'Notes from a beautiful place out in the country';
export const SITE_URL = process.env.SITE_URL || 'https://sreguyal.github.io';

export const PORTRAIT: { light: string; dark?: string } | undefined = {
  light: '/portrait-light.webp',
  dark: '/portrait-dark.webp',
};

export const LINKS = [
  { label: 'Email', href: 'mailto:sreguyal@stanford.edu' },
  { label: 'GitHub', href: 'https://github.com/sreguyal' },
];
