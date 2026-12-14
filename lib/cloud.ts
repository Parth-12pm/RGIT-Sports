export const GALLERY_CATEGORIES = ["Cricket", "Football", "Badminton", "Chess", "Table Tennis", "Basketball", "Marathon", "Yoga", "Awards", "Team", "Other"] as const;

/** Cloudinary delivery URL resized for the screen (thumbnails stay light, the lightbox gets a big one). Other URLs pass through. */
export function sized(url: string, width: number): string {
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
  return url.replace("/upload/", `/upload/c_limit,w_${width},q_auto,f_auto/`);
}
