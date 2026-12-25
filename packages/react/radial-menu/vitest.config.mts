import baseConfig from '@maru-ui/config-vitest/vitest.browser.mjs';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  ...baseConfig,
  esbuild: {
    jsx: 'automatic',
  },
  test: {
    ...baseConfig.test,
    setupFiles: [],
  },
});
