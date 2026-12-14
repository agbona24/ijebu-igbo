# Editorial gaps for review

Nothing below has been invented. These are fields the redesigned sections can
display but for which the repository holds no verified content yet.

## Seven towns (`src/data/towns.ts`)
The spec asks every town to have: dedicated photography, historical
introduction, cultural identity, traditional leadership, notable landmarks and
historical significance. Today each town has `image`, `tagline`, `history`,
`institution` and `oba`. Missing as structured fields:
- **Notable landmarks** per town (some exist as articles/places in `src/data/places.ts`; not linked per town).
- **Cultural identity** statement per town.
- **Historical significance** statement per town.
- **Dedicated photography**: several towns reuse the Oba's portrait as the lead image (e.g. Ojowo, Imope-Ijebu, Aparaki). A landscape/landmark photograph is needed.

## Royal institution
- Succession is documented from the kings collection; the 1994 to 2022 vacancy is stated on the site. Earlier holders of the Orimolusi title beyond the recorded lineage need sources before they are listed.
- Related historical documents: no scanned documents are attached to Orimolusi profiles yet.

## People (`src/data/people.ts`, `profiles.ts`)
- Profiles support photograph, biography and achievements only where supplied. Many entries have no photograph or dated biography.

## Archive (`src/data/gallery.ts`)
- Many items lack date, photographer/attribution and source. The lightbox shows these when present; they should be filled in.
- Oral histories, documents and community-submitted items have pages but few or no catalogued items.

## Images
- No new photography was added. Hero keeps the existing banner; all imagery is reused.
