// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import react from '@astrojs/react';
import starlightAutoSidebar from 'starlight-auto-sidebar'
import { generateFiles } from './scripts/generateSchemas'
import ifDirective from './scripts/integrations/astro-if-directive/register';
import { unified } from '@astrojs/markdown-remark';

import tailwindcss from '@tailwindcss/vite';

const isProd = import.meta.env.PROD;
import { visit } from 'unist-util-visit';

function rehypeMarkdownLists() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (['ul', 'ol', 'li'].includes(node.tagName)) {
        node.properties.className = [
          ...(node.properties.className || []),
          `markdown-${node.tagName}`,
        ];
      }
    });
  };
}

// https://astro.build/config
export default defineConfig({
    site:"https://umo.xele.org",
    publicDir:isProd ? "./public_empty":"./public",
    integrations: [starlight({
        title: 'UMO Knowledge Base',
        favicon: '/favicon.png',
        logo: {
          alt: 'UMO logo',
          src: './public/favicon.png',
        },
        social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Xele02/UMO' },
            {icon:'discord', label: 'Discord', href:'https://discord.gg/xeT57fyayE'},
            {icon:'translate', label: 'Weblate', href:'https://umo-translate.xele.org/'}
        ],
        customCss: [
            './src/styles/global.css',
            './src/styles/style.common.css',
            './src/styles/styles.module.css',
        ],
        plugins: [starlightAutoSidebar()],
        routeMiddleware: './src/routeData.ts',
        sidebar: [
            {
                label: 'Welcome',
                link:'/'
            },
            {
                label: 'Getting Started',
                items:[{autogenerate: { directory: 'getting-started' } }],
            },
            {
                label: 'Documentation',
                items:[{autogenerate: { directory: 'documentation' } }],
            },
            {
                label: 'Translation',
                items:[{autogenerate: { directory: 'translation' } }],
            },
            {
                label: 'Create Dlc',
                items:[{autogenerate: { directory: 'create-dlc' } }],
            },
            {
                label: 'Code',
                items:[{autogenerate: { directory: 'code' } }],
            },
        ],
        components:{
            TableOfContents:'./src/components/UMOTableOfContents.astro',
        },
        }), 
        react(),
        {
            name: "prebuild schema",
            hooks: {
                "astro:config:setup"({logger}) {
                    logger.info("Start Build Schema");
                    generateFiles();
                    logger.info("End Build Schema");
                },
            },
        },
        ifDirective(),
    ],
    vite: {
      ssr: {
          noExternal: isProd?['primereact']:[],
      },

      build:{
          copyPublicDir:false
      },

      resolve: {
          preserveSymlinks: true,
      },

      plugins: [tailwindcss()],
      server:{
        watch:{
            ignored:["**/src/data/json/**/*.json"]
        }
      }
    },
    markdown: {
        processor: unified({
        rehypePlugins: [rehypeMarkdownLists],
        }),
    },
});