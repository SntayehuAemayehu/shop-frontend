export const getTheme = () => document.documentElement.dataset.theme ?? 'light';
export const setTheme = (t: string) => { localStorage.setItem('theme', t); document.documentElement.dataset.theme = t; };
export const initTheme = () =>
  setTheme(localStorage.getItem('theme') ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));