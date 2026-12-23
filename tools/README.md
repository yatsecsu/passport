# Site maintenance

## Image assets

The site uses ordinary relative image URLs so both HTTP hosting and opening the
language pages directly from disk work without a server or a build step.
Publish the complete site, including `assets`, rather than the HTML files alone.

To externalize images from a fresh legacy export, run from the site root:

```powershell
node .\tools\externalize-images.cjs
```

The script extracts embedded JPEG, PNG and WebP bytes without resizing or
re-encoding them. Content-addressed names share identical images between PL and
EN; localized artwork remains separate. Repeated runs do not rewrite the pages
or existing images. Unreferenced files are not automatically deleted.
The script only extracts images; it does not replace or regenerate the site's
current UI and image-loading code.

Offscreen list and map-preview images receive their source only when they
intersect the viewport. The passport additionally prepares at most its next
spread. Existing layout containers and explicit map-preview dimensions reserve
space while images load.
The sheen uses an inline SVG mask referencing the same image, preserving local
file preview without cross-origin CSS image-mask requests.

## Interface and collection state

Keep the inline application JavaScript and CSS in the PL and EN pages identical;
the payload language selects the translated interface text.

Film filters (`todo`, `done`, `all`) display only video cards. The Collection
tab brings My passport, country-set progress, medals and stamp backup controls
together. Film history snapshots preserve the active filter and search; the
legacy `#nagrody` and `#awards` hashes continue to open Collection.

Watched marks are personal, browser-local choices, not YouTube playback history.
Marking a film still collects its stamp and uses the existing stamp and award
presentation. The storage keys and backup JSON format are unchanged. Import
merges known stamp IDs into the existing collection rather than replacing it.

## Appearance and compact controls

The shared [appearance script](../assets/appearance.js) runs before the styles
are painted. Without a saved preference it follows `prefers-color-scheme`,
including system changes while the page is open. A manual choice is stored as
`light` or `dark` under `yatsecsu.passport.theme.v1` and takes precedence over
the system. Other open tabs receive preference changes through storage events.
This setting does not change collection data.

[Interface styles](../assets/interface.css) provide the light palette and one
shared icon-control style for header and entry tools. Icon-only controls must
retain accessible names and the existing tooltip presentation. Primary viewing
and watched-mark actions keep their text labels.

Watched film-card thumbnails reuse `collectionStamp.makeMark`, the same static
imprint as the passport. Merely rendering a thumbnail must not call `strike`
or play collection audio.

Film-card checkboxes use the same `setWatched` operation as the passport.
Their visible labels and accessible names/states replace tooltips, keeping the
thumbnail and stamp effect unobstructed during hover and keyboard focus.
`collectionStamp.strike` returns a promise that settles when the effect finishes
or is stopped. Only then is a card removed from a filter it no longer matches;
other cards and the current search are retained. Undo cancels that card's effect,
and pending awards use the full medal dialog after stamping. Fresh medal dialogs
clearly announce the award, then close automatically after 1.8 seconds; manually
opened medal details remain dismissible. Pending medal notifications retry while
a stamp effect or another dialog is active instead of being discarded. Award
threshold crossings are checked directly so stale saved "seen" IDs cannot hide
a medal earned by the current stamp.
Thumbnail image sizing must exclude `.collection-tool` so the wooden stamp keeps
the same proportions as in the main passport.

The passport pages drum lists every entry with the current page centred and
its neighbours scaled down and faded. It is vertical above 1020 px and
horizontal below. Clicking an entry or a user scroll (wheel, touch or pointer)
turns the passport; programmatic and focus scrolling do not. Rows keep the red
progress strip and the shared static imprint.

Closing the passport hides the page imprint together with the turning spread.

## Collection highlights

Derived from the browser-local watched set; nothing else is stored:

- Countries with at least two films show a `countrySetLine` chip under the
  entry subtitle. Collection presents each country's progress as a card with a
  flag SVG and local stamp artwork; supplied country illustrations live in
  `assets/images/country-art`, with the entry stamp as a fallback. Completed
  sets use gold styling.
  Film medals use 1, 5, 10, 20, 35, 50, 75 and 100-stamp milestones; country
  medals use 1, 2, 3, 5, 10, 15, 20, 30, 50, 75 and 100-country milestones.
  Each medal appears only when the channel has enough films or distinct countries
  for it to be attainable. Country medals are aggregate travel milestones, not
  per-country completion badges.
- `coverSeal` adds a gold count seal to the passport and album covers once at
  least one stamp is collected, and a "complete" seal for the full collection.
- The newest film (`page 0`) shows `.entry-new` above its title until watched.
- When a stamp is collected on the passport page, `progressFrom` keeps the
  progress bar in its `.pending` state until the stamp effect settles;
  `releaseProgress` then animates it. Reduced motion updates immediately.
- `recentStampId` (memory only) makes My passport in Collection turn to the
  spread holding the newest stamp and highlight it once with
  `.album-stamp.fresh`.

Collection's download/import controls sit below the medals and keep the
existing browser-local backup format.

Country-set cards resolve their art from the ISO code in each exported entry:
`assets/images/country-art/<lowercase-code>.webp` and
`assets/images/country-art/flags/<lowercase-code>.svg`. New exports include
`country_code`; older exported data uses the existing name-to-code fallback.
To add a country, add its translated names and ISO code to the engine's
`COUNTRIES` table, then add the two assets. The cards discover countries from
the exported entries, so no PL/EN UI map change is needed. Missing artwork
falls back to the entry stamp; a missing flag falls back to a globe.
