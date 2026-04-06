/**
 * @type {() => import('astro').AstroIntegration}
 */
export default () => ({
  name: 'client:if', // the name of the integration
  hooks: {
    'astro:config:setup': ({ addClientDirective }) => {
      addClientDirective({
        name: 'if', // the name of the directive
        entrypoint: './scripts/integrations/astro-if-directive/if.js',
      });
    },
  },
});