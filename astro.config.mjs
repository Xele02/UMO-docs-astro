// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import react from '@astrojs/react';
import starlightAutoSidebar from 'starlight-auto-sidebar'
import { generateFiles } from './scripts/generateSchemas'
import ifDirective from './scripts/integrations/astro-if-directive/register';

const isProd = import.meta.env.PROD;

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
                autogenerate: { directory: 'getting-started' },
            },
            {
                label: 'Documentation',
                autogenerate: { directory: 'documentation' },
            },
            {
                label: 'Translation',
                autogenerate: { directory: 'translation' },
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
        }
    },
});