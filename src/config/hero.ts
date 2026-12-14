/**
 * Home hero artwork. Swap the banner here: this is the only file to change.
 *
 * `wide` is the landscape banner (about 2:1) used from tablet up; list each
 * width you export. `portrait` is a crop centred on the subject for phones.
 * `focus` is the point the scroll camera zooms toward (CSS transform-origin).
 * Also update the <link rel="preload"> in index.html if the file names change.
 */
export const HERO_ART = {
  wide: [
    { src: "/images/hero/heritage-banner-800.webp", width: 800 },
    { src: "/images/hero/heritage-banner-1200.webp", width: 1200 },
    { src: "/images/hero/heritage-banner-1774.webp", width: 1774 },
  ],
  portrait: "/images/hero/heritage-banner-portrait-680.webp",
  alt: "His Royal Majesty Oba Lawrence Jaiyeoba Adebajo, the Orimolusi of Ijebu-Igbo, seated in cream agbada and coral beads at sunset, with the Ijebu-Igbo arch and the town behind him",
  /** Where the camera pushes in, as a percentage of the frame. */
  focus: { desktop: "60% 32%", mobile: "50% 30%" },
  /** Centre of the sun's glow, used for the light layer. */
  sun: { x: "92%", y: "50%" },
} as const;
