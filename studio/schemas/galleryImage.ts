import { defineField, defineType } from "sanity";

export default defineType({
  name: "galleryImage",
  title: "Gallery Image",
  type: "document",
  fields: [
    defineField({ name: "image", title: "Image", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "alt", title: "Alt Text", type: "string", validation: (r) => r.required() }),
    defineField({ name: "caption", title: "Caption", type: "string", description: "Shown under the image in the archive and lightbox." }),
    defineField({
      name: "category",
      title: "Archive Category",
      type: "string",
      options: {
        list: [
          "Royal ceremonies",
          "Cultural festivals",
          "Traditional institutions",
          "Historical landmarks",
          "Community events",
          "Royal personalities",
          "Historical photographs",
          "Town places",
        ],
      },
    }),
    defineField({
      name: "town",
      title: "Related Town",
      type: "string",
      options: { list: ["oke-sopen", "ojowo", "atikori", "oke-agbo", "japara", "imope-ijebu", "aparaki"] },
    }),
    defineField({ name: "order", title: "Display Order", type: "number" }),
  ],
  preview: {
    select: { title: "alt", media: "image" },
  },
});
