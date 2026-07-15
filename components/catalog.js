import { projectFolders } from "@/content/site";
import { projectSlug } from "./slug";

// Every project, flattened with its folder + stable slug — powers the
// /projects catalog grid, the per-project pages, and their static params.
export const catalog = projectFolders.flatMap((f) =>
  f.items.map((item) => ({ ...item, folder: f.label, folderId: f.id, slug: projectSlug(item) }))
);
