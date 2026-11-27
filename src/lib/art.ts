// Finds each member's artwork.
// Drop images into src/assets/<member-id>/ (the folder name must match the member's file name,
// e.g. src/assets/executress/ for src/content/members/executress.md) and they appear on the site.
//
// Order and descriptions (alt text, read aloud to blind visitors and used by search engines)
// come from the member's `art:` list. The FIRST piece in that list is the cover, used on the
// landing page. Images in the folder but not in the list still show, after the listed ones.

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/*/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

export interface Piece {
  src: ImageMetadata;
  alt: string;
  ratio: string; // the image's own shape, e.g. "3000/3865"
}

export function artFor(
  id: string,
  name: string,
  list: { file: string; alt: string }[] = [],
): Piece[] {
  const prefix = `/src/assets/${id}/`;
  const inFolder = Object.keys(files)
    .filter((p) => p.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const listed = list
    .map((l) => ({ path: prefix + l.file, alt: l.alt }))
    .filter((l) => files[l.path]); // skip names with no matching file
  const rest = inFolder
    .filter((p) => !listed.some((l) => l.path === p))
    .map((path) => ({ path, alt: `Artwork by ${name}` }));

  return [...listed, ...rest].map(({ path, alt }) => {
    const src = files[path].default;
    return { src, alt, ratio: `${src.width}/${src.height}` };
  });
}
