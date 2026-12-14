/** Cheap check that lets the app skip loading the Sanity client entirely when the CMS is not configured. */
export const isSanityConfigured =
  !!import.meta.env.VITE_SANITY_PROJECT_ID &&
  import.meta.env.VITE_SANITY_PROJECT_ID !== "placeholder";

/** Lazily load the Sanity client so it never weighs on the initial bundle. */
export async function getSanityClient() {
  const { sanityClient } = await import("@/lib/sanity");
  return sanityClient;
}
