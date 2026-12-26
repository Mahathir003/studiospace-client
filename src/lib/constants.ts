export const STUDIO_CATEGORIES = [
  "Photo Studios",
  "Sound Stages",
  "Podcast Rooms",
  "Music Suites",
  "Art Workshops",
] as const;

export const AMENITY_OPTIONS = [
  "Cyclorama Wall",
  "Soundproof Acoustic Panels",
  "3-Point LED Lighting Kit",
  "High-Speed Fiber Wi-Fi",
  "Green Screen Backdrop",
  "Shure SM7B Podcast Mics",
  "Makeup & Wardrobe Dressing Room",
  "Freight Elevator & Load-In Access",
  "Climate Control / AC",
  "Client Lounge & Espresso Bar",
] as const;

/**
 * Prevents open-redirect vulnerabilities by allowing only internal app paths.
 */
export function getSafeRedirectPath(
  rawRedirect: string | null,
  fallback = "/",
): string {
  if (!rawRedirect) return fallback;
  if (!rawRedirect.startsWith("/") || rawRedirect.startsWith("//")) {
    return fallback;
  }
  return rawRedirect;
}
