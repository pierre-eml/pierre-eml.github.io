// Builds a link that works whatever the address of the site is
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const to = (path = '') => `${base}/${path}`;
export const isReady = (text) => Boolean(text) && !text.includes('[');
