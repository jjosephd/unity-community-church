import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'hwaszqf8',
    dataset: 'production',
  },
  project: {
    basePath: '/studio',
  },
  studioHost: 'ucc-studio',
});
