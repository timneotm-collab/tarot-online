import { defineConfig } from 'vite';
export default defineConfig({
  base: process.env.GITHUB_REPOSITORY
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    : './',
  server: {
    host: '0.0.0.0',
    allowedHosts: ['3000-iy9v5e80on7aq05hg2e6k-1921ba27.us5.manus.computer']
  }
});
