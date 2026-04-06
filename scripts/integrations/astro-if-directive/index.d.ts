import 'astro'
declare module 'astro' {
  interface AstroClientDirectives {
    'client:if'?: boolean
  }
}