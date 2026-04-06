
import type { MarkdownHeading } from 'astro';

export interface TocItem extends MarkdownHeading {
	children: TocItem[];
}
export type TocLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type TocInner = {
  level:TocLevel,
  key:string,
  value:string,
};
export type Toc = {
  [K in string]:TocInner
};
export type TocBase = {
  [K in string]:TocBase|undefined
};

export type TocDef = {
  [K in string]:string
}

export function findTocInner(toc:TocItem[], name:string):TocItem|null
{
  for(let c of toc)
  {
    if(c.slug == name)
      return c;
    let d = findTocInner(c.children, name);
    if(d)
      return d;
  }
  return null;
}

export function findToc(toc:TocItem[], name:string):TocItem
{
  const d = findTocInner(toc, name);
  if(!d)
    throw new Error(`Toc path ${name} not found`);
  return d;
}
