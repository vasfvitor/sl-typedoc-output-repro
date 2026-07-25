// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { createStarlightTypeDocPlugin } from 'starlight-typedoc';

const [aPlugin, aSidebarGroup] = createStarlightTypeDocPlugin();
const [bPlugin, bSidebarGroup] = createStarlightTypeDocPlugin();

export default defineConfig({
  integrations: [
    starlight({
      title: 'repro',
      pagefind: false,
      plugins: [
        aPlugin({
          // output: 'add',
          entryPoints: ['./packages/add/index.ts'],
          tsconfig: './packages/add/tsconfig.json',
        }),
        bPlugin({
          entryPoints: ['./packages/subtract/index.ts'],
          tsconfig: './packages/subtract/tsconfig.json',
        }),
      ],
      sidebar: [aSidebarGroup, bSidebarGroup],
    }),
  ],
});
