// Stable anchor id for a project entry — used for deep links from the
// main-page explorer into /projects (e.g. /projects#motion-control-car).
export const projectSlug = (item) =>
  item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
