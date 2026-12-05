import { experience, site } from "@/content/site";

// Built by src/app/opengraph-image.png/route.tsx. Pages that set their own openGraph pass it again,
// since a page's openGraph replaces the layout's instead of merging with it.

// LinkedIn and other link-preview services cache an image by its URL, so a new image at the same
// URL keeps showing the old one. The version below changes whenever the text drawn on the image
// changes, which gives the updated image a new URL.
const current = experience.find((e) => e.current);
const imageText = `${site.name}|${current?.role ?? site.role}`;
let hash = 5381;
for (const char of imageText) hash = ((hash * 33) ^ char.charCodeAt(0)) >>> 0;
const version = hash.toString(36);

export const ogImage = { url: `/opengraph-image.png?v=${version}`, width: 1200, height: 630, alt: `${site.name} — ${site.role}` };
