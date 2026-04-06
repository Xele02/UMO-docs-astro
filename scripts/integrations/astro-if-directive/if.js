/**
 * @type {import('astro').ClientDirective}
 */
export default async (load, options) => {
  if (!options.value) return;
  const hydrate = await load();
  await hydrate();
};