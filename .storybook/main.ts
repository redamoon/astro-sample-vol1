import type { StorybookConfig } from '@storybook/vue3-vite';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';

const config: StorybookConfig = {
  framework: '@storybook/vue3-vite',
  stories: ['../src/**/*.stories.@(js|ts)'],
  addons: [],
  async viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), vue(), tailwindcss()];
    return config;
  },
};

export default config;
