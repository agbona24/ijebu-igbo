import { useQuery } from "@tanstack/react-query";
import { getSanityClient, isSanityConfigured } from "@/lib/sanityEnv";
import { GALLERY_QUERY } from "@/lib/sanityQueries";
import { ARCHIVE, type GalleryItem } from "@/data/gallery";

export type GalleryImage = GalleryItem;

type SanityGalleryRecord = Partial<GalleryItem> & { src: string; alt: string };

export function useSanityGallery() {
  return useQuery<GalleryItem[]>({
    queryKey: ["gallery"],
    queryFn: async () => {
      if (!isSanityConfigured) return ARCHIVE;
      try {
        const results = await (await getSanityClient()).fetch<SanityGalleryRecord[]>(GALLERY_QUERY);
        if (!results?.length) return ARCHIVE;
        return results.map((r) => ({ ...r, category: r.category ?? "Archive" }) as GalleryItem);
      } catch {
        return ARCHIVE;
      }
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: ARCHIVE,
  });
}
