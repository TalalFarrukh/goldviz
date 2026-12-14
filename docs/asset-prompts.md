# Goldviz — Flow Asset Prompt Pack

Prompts for **Google Flow** (Nano Banana for images, Veo for video).
Every asset has an **ID**. Name your downloads with that ID (e.g. `H1-16x9.mp4`, `D4.png`) and drop them all into `assets-raw/` at the repo root. I'll handle cropping, compression, WebP/AVIF conversion and wiring them into the site.

---

## 0. How to use this

1. **Paste the Style Block** (below) at the end of every image prompt. It keeps the whole site looking like one brand.
2. **Images first, video second.** For each video, first generate its *first frame* with Nano Banana, then use Flow's **Frames to Video** with that image as the start frame and the Veo prompt. You get much more control than text-to-video alone, and the still doubles as the video's poster image.
3. **Generate 3–4 variations** of each and pick the best. Reject anything with warped hands, extra fingers, melted architecture, gibberish text or odd faces.
4. **Download at the highest resolution** Flow offers. Don't compress or screenshot.
5. Veo clips: download without upscaling artefacts; audio doesn't matter (videos play muted).

### Style Block (append to every image prompt)

> Editorial travel photography, shot on a full-frame camera with a 35mm lens, natural golden-hour light, warm and calm mood, soft film-like colour grade with gentle gold highlights and deep navy shadows, shallow depth of field, clean uncluttered composition with negative space, photorealistic, high detail. No text, no logos, no watermarks, no signage, no brand names.

### Rules for people in shots
- People are seen **from behind, in silhouette, side-on at a distance, or as hands/details only**. AI faces up close look fake and erode trust.
- Audience is Pakistani families and couples: **modest clothing** throughout. Women in loose, flowing outfits (shalwar kameez, abaya or modest maxi dress; dupatta/hijab where noted). No swimwear, no kissing.
- Couples: affection shown through holding hands, walking together, sharing a view.

### Rules for holy sites
- **Do not** AI-generate the Kaaba, Masjid al-Haram or the Green Dome. AI gets the architecture subtly wrong and it will look off to anyone who has been there. For those, use your own photos or licensed stock (I can suggest sources).
- AI is used for *atmosphere*: ihram, tasbih, prayer mats, dawn light, pilgrims from behind, generic Islamic architectural details.

---

## 1. Hero videos (homepage) — Veo, 8 seconds each

The homepage hero will have three tracks — **Umrah · Honeymoon · Holidays** — with a video behind each. Generate **both 16:9 (desktop) and 9:16 (mobile)** for each. Videos must be **calm, slow, and loop cleanly**: no cuts, no fast motion, no camera shake.

### H1 — Umrah: "The Journey Begins"
**First frame (Nano Banana, 16:9 and 9:16):**
> Close-up of a man's hands holding a simple wooden tasbih (prayer beads), resting on folded white ihram cloth, beside a small leather passport holder and a boarding pass, on a cream linen surface near a window. Soft early-dawn light streams in from the left, catching the texture of the white cotton. Calm, reverent, quiet. [Style Block]

**Veo prompt:**
> Very slow push-in on the hands holding the tasbih. The fingers gently move one bead along the string. Soft dawn light slowly brightens across the white ihram fabric; a curtain moves slightly in a breeze. Calm, reverent, peaceful. Static, smooth camera, no cuts.

**Alternate H1b (if you want people instead of a still life):**
> Wide shot from behind of a group of pilgrims in white ihram walking slowly across a vast polished white marble courtyard at dawn, long soft shadows, warm golden sky, out-of-focus arches and a distant minaret silhouette in the background (generic, not a specific mosque). Peaceful, unhurried. [Style Block]

Veo: *"Slow steady tracking shot following behind the pilgrims as they walk. Light gently warms. No cuts, smooth gimbal movement."*

### H2 — Honeymoon: "Just the Two of You"
**First frame:**
> A young South Asian couple seen from behind, standing barefoot at the end of a wooden overwater jetty in the Maldives at sunset, holding hands, looking out at a calm turquoise lagoon. She wears a flowing modest pastel maxi dress with a light scarf over her shoulders; he wears a linen shirt and trousers. Overwater villas soft-focus to the side, sky gradient from gold to soft pink. Romantic, serene, tasteful. [Style Block]

**Veo prompt:**
> Slow cinematic drone pull-back and rise from behind the couple, revealing the overwater villas and the turquoise lagoon glowing at sunset. Her scarf moves gently in the breeze. Gentle ripples on the water. Smooth, no cuts.

### H3 — Holidays & Travel: "Above the Clouds"
**First frame:**
> View from an airplane window seat: the wing stretching out over a sea of soft clouds at golden hour, the sun low on the horizon creating a warm gold glow along the wing edge. Clean, aspirational, sense of possibility. No airline livery or markings. [Style Block]

**Veo prompt:**
> Steady view out of the airplane window. Clouds drift slowly past beneath the wing, sunlight flares softly across the wing edge. Calm, smooth, no cabin shake, no cuts.

**Alternate H3b (destination energy):**
> Aerial drone shot gliding slowly over turquoise water between tall limestone karst islands in Krabi, Thailand, a few traditional wooden longtail boats anchored near a white sand beach, morning light. [Style Block]

Veo: *"Slow forward drone glide over the water between the limestone islands. Gentle, smooth, no cuts."*

---

## 2. Service page headers — Nano Banana, 16:9

Wide banners behind each service page's title. Keep the **left 40% calm and darker** (text sits there).

| ID | Page | Prompt |
|---|---|---|
| S1 | Umrah | Still life of a folded white ihram, a wooden tasbih, a small Quran with a plain dark green cover, and a pair of simple sandals on a cream marble floor, soft dawn light from the right, lots of empty calm space on the left. [Style Block] |
| S2 | Honeymoon | A private infinity pool villa at golden hour in Bali, a floating breakfast tray with tropical fruit and two coffee cups on the pool water, frangipani petals, lush jungle and rice terraces softly blurred in the background, calm empty space on the left. [Style Block] |
| S3 | Holiday Tours | A flat-lay on a wooden table: a vintage paper map, two passports, a camera, sunglasses, a straw hat and a small potted palm leaf, warm afternoon light from the right, empty space on the left. [Style Block] |
| S4 | Visa & Appointments | Close-up of an open passport with colourful entry stamps, a fountain pen, a neatly organised document folder and a boarding pass on a dark navy leather desk pad, soft directional window light, shallow depth of field, calm empty space on the left. Stamps are abstract shapes, no readable text. [Style Block] |
| S5 | Travel Insurance | A South Asian family of four seen from behind walking through a bright modern airport terminal with rolling suitcases toward large windows with a parked plane outside, morning sun, mother in a modest shalwar kameez with dupatta, feeling of safety and calm. [Style Block] |
| S6 | Air Tickets | Wide shot of a modern airport departures area at sunrise through floor-to-ceiling glass, a single passenger silhouette with a carry-on watching a plane taxi on the runway, golden light, no airline markings or signage. [Style Block] |
| S7 | Hotels | A calm, elegant hotel room at golden hour seen from the doorway: a neatly made king bed with crisp white linen and a muted gold throw, a small hard-shell suitcase resting at the foot of the bed, floor-to-ceiling windows on the right with sheer curtains and a softly blurred city skyline at sunset, a single white orchid on the bedside table, warm lamp glow, calm and uncluttered, darker empty space on the left. No logos, no branded items, no artwork with text. [Style Block] |

---

## 3. Destination images — Nano Banana

Generate each destination **once at 16:9** with the subject centred. The site crops it to 4:3 for package cards and uses the full frame as that tour page's header.

> ⚠️ Landmarks (Flame Towers, Petronas) are often slightly wrong in AI images. Compare against a real photo before approving; if it looks off, tell me and I'll use licensed stock for that one.

| ID | Destination | Prompt |
|---|---|---|
| D1 | Baku, Azerbaijan | The Baku skyline at blue hour seen from Highland Park: three curved glass Flame Towers glowing with warm light, the old city walls and the Caspian Sea promenade below, a couple seen from behind at the railing in the foreground, she in a modest long coat and headscarf. [Style Block] |
| D2 | Kuala Lumpur, Malaysia | The Kuala Lumpur skyline at dusk, the twin Petronas Towers illuminated in silver light, the KLCC park and lake in the foreground with soft reflections, lush tropical trees framing the edges. [Style Block] |
| D3 | Thailand | Traditional wooden longtail boats with colourful ribbons on their bows anchored in clear turquoise water at Railay Beach, Krabi, towering limestone cliffs, soft morning light. [Style Block] |
| D4 | Bali, Indonesia | The Tegallalang rice terraces in Ubud at sunrise, layered green terraces, palm trees, light mist, a lone figure in a modest white dress and straw hat walking along the terrace path, seen from behind. [Style Block] |
| D5 | Maldives | Aerial view of a curved line of overwater villas on stilts over a calm turquoise lagoon, a white sand island with palm trees, crystal clear water showing coral shadows, soft late-afternoon light. [Style Block] |
| D6 | Turkey | Dozens of hot-air balloons floating over the fairy-chimney rock valleys of Cappadocia at sunrise, a couple seen from behind on a rooftop terrace with a rug and cushions in the foreground, she in a modest long dress and headscarf. [Style Block] |
| D7 | Sri Lanka | A blue train crossing the Nine Arch Bridge in Ella, Sri Lanka, surrounded by green tea-covered hills and jungle, light morning mist in the valley. [Style Block] |
| D8 | Uzbekistan | The Registan square in Samarkand at golden hour, three grand madrasas with turquoise tilework, blue domes and tall arched portals, a few travellers seen from behind in the foreground, long soft shadows. [Style Block] |
| D9 | China | The Great Wall of China winding along green mountain ridges at sunrise, soft mist in the valleys below, two travellers seen from behind walking on the wall in the foreground. [Style Block] |

*All nine destinations (D1–D9) are offered.*

---

## 4. Honeymoon section imagery — Nano Banana, 4:5

A gallery strip for the Honeymoon page and the homepage honeymoon block. These sell the *feeling*.

| ID | Prompt |
|---|---|
| M1 | A candlelit private dinner table for two on a white sand beach at dusk, lanterns in the sand, white fabric canopy gently lit, calm sea and pink sky behind. No people. [Style Block] |
| M2 | A floating breakfast tray in a private villa pool, fruit, pastries, two glasses of fresh juice, frangipani flowers on the water, jungle background, morning light. No people. [Style Block] |
| M3 | Close-up of a couple's hands — hers with fresh bridal mehndi (henna) and gold bangles, his holding hers — resting on a yacht railing above turquoise water. [Style Block] |
| M4 | A South Asian couple seen from behind, walking hand in hand along a quiet cobbled street in an old European-style town in the evening, warm street lamps, she in a modest long coat and scarf. [Style Block] |
| M5 | A luxury villa bedroom with white linens and flower petals arranged in a heart on the bed, open doors to a private pool and ocean view, soft golden light. [Style Block] |

> M3 (mehndi) is the one that will really speak to Pakistani newlyweds; worth spending variations on it.

---

## 5. Umrah supporting imagery — Nano Banana

| ID | Ratio | Prompt |
|---|---|---|
| U1 | 4:5 | An elderly South Asian man in white ihram seen from behind, being gently guided by the arm by his adult son, walking through a bright airport terminal toward a large window at dawn. Caring, respectful, emotional. [Style Block] |
| U2 | 4:5 | Close-up of a woman's hands in a white abaya sleeve holding an open small prayer book, sitting on a patterned prayer mat, soft dawn light, deeply peaceful. [Style Block] |
| U3 | 4:5 | Pilgrims seen from behind at a distance walking toward the arched entrance of a grand marble mosque with generic Islamic geometric patterns, golden late-afternoon light, peaceful. Generic architecture, not a specific real mosque. [Style Block] |
| U4 | 16:9 | A tray of Ajwa dates and a small cup of Arabic coffee and a glass of water on a carved wooden table, soft evening light, warm hospitality. [Style Block] |

**You'll still need (real photos, not AI):** 2–3 shots of the Kaaba / Masjid al-Haram and Masjid an-Nabawi. Your own group trip photos are ideal and the most trustworthy thing on the site. Otherwise I'll suggest licensed stock.

---

## 6. Social share background — Nano Banana, 16:9

| ID | Prompt |
|---|---|
| O1 | An abstract, elegant background: soft out-of-focus golden-hour bokeh over a deep navy-to-midnight gradient, with a faint gold light streak curving across like a flight path. Lots of empty space in the centre. [Style Block] |

I'll put the logo and page titles on top of this in code, so every page gets its own share preview automatically.

---

## 7. Social / ad verticals — Veo, 9:16 *(later, optional)*

These reuse the 9:16 hero clips above. Once the site is live I'll write a separate set of 3–5 second ad hooks for Meta reels (Honeymoon season, Ramadan Umrah, Visa appointments).

## 8. Fixed package images — Nano Banana, 16:9 (+ optional 1:1)

One image per ready-to-book package. The **16:9** image is used full width behind the package page header (text sits on the left on desktop, so keep the subject **centre or right**) and is cropped to 16:10 for the package cards. It must show **what the package actually includes** (hotel type, view, activity), because it doubles as the Google Ads landing page: a water-villa photo on a beachfront-hotel package is a mismatch.

**Optional 1:1:** generate the same prompt at 1:1 if you want square image assets for Google Ads / Meta. I can crop the 1.91:1 ad size from the 16:9 myself.

| ID | Package | Prompt |
|---|---|---|
| P1 | Azerbaijan Honeymoon (Old City hotel, private full-day tour of old & modern Baku) | A South Asian couple seen from behind, walking hand in hand through a narrow cobbled lane of Baku's walled Old City at dusk, honey-coloured sandstone walls, carved wooden balconies, warm lanterns glowing, the three curved glass Flame Towers softly lit on the skyline in the far distance above the rooftops. She wears a modest long camel coat and a silk headscarf, he wears a dark overcoat. Romantic, quiet, intimate. [Style Block] |
| P2 | Thailand Honeymoon (4-star pool-view rooms in Pattaya & Bangkok, Coral Island speedboat trip) | A South Asian couple seen from behind on the balcony of a 4-star hotel room, leaning on the railing and looking down at a large turquoise resort swimming pool lined with palm trees and sun loungers, the sea and a tropical island on the horizon at sunset. She wears a modest flowing pastel maxi dress and a light dupatta over her hair, he wears a linen shirt. Warm, relaxed, honeymoon mood. [Style Block] |
| P2-alt | Thailand Honeymoon (Coral Island) | A white speedboat arriving at a white sand beach on a small tropical island near Pattaya, clear turquoise shallow water, green hills, a South Asian couple seen from behind wading ashore hand in hand, she in a modest flowing maxi dress and headscarf. Bright, joyful, mid-morning light. [Style Block] |
| P3 | Maldives Honeymoon (beachfront 3-star hotel, pool view, snorkel/dolphin/sandbank trip) | A small, stylish beachfront boutique hotel on a local Maldivian island: a turquoise swimming pool with white sun loungers and leaning palm trees in the foreground, white sand beach and a calm turquoise lagoon just beyond, a South Asian couple seen from behind walking along the pool edge at sunset, she in a modest flowing white maxi dress and headscarf. Low-rise hotel only: no overwater villas, no stilted bungalows. [Style Block] |
| P3-alt | Maldives Honeymoon (sandbank trip) | Aerial drone view of a tiny white sandbank in the middle of a vivid turquoise lagoon, a small white excursion boat moored beside it, a couple seen from above standing on the sand holding hands, she in a modest flowing maxi dress, gentle late-morning light. [Style Block] |

### S8 — Packages page header (16:9)

The banner at the top of `/packages`, which lists every ready-to-book package (honeymoon, holidays and, soon, Umrah). Title text sits on the **left**, so keep the subject in the **right half** and the left third calm and dark.

| ID | Prompt |
|---|---|
| S8 | View from inside a plane at golden hour: on the right side of the frame, a passenger's hands (a woman's hand with a few gold bangles and a modest sleeve) resting on the tray table, holding two passports with boarding passes tucked inside, the oval window beside them showing the wing above a sea of glowing clouds and the setting sun. The left side of the frame falls softly into the dim cabin. Anticipation, "everything's arranged". [Style Block] |
| S8-alt | A neatly packed open hard-shell suitcase on a crisp white hotel bed, positioned on the right side of the frame: folded modest clothes, a silk scarf, two passports with boarding passes, sunglasses and a small camera, soft window light from the right, the left side of the frame an out-of-focus warm hotel room. Calm, organised, ready to go. [Style Block] |

> Generate the main prompt first. The `-alt` versions are fallbacks if the main one doesn't come out convincing, or extra images if you later want a small gallery on the package page.

> ⚠️ The Flame Towers in P1 are often subtly wrong in AI images. If they look off, regenerate with "the Flame Towers" removed; the Old City lane alone is enough.

**Naming:** `P1.png`, `P2.png` (or `P2-alt.png`), `P3.png`, `S8.png`, plus `P1-1x1.png` etc. for squares. Drop them in `public/` like last time and I'll convert, crop and wire them in.

**Umrah packages:** prompts will follow once the packages are in. The holy-site rule above still applies (no AI Kaaba or Haram).

---

## Checklist

- [ ] H1 / H2 / H3 — first frames + videos, 16:9 **and** 9:16
- [ ] S1–S7 service headers
- [ ] D1–D4 (+ any of D5–D8 you sell), 4:5 **and** 16:9
- [ ] M1–M5 honeymoon gallery
- [ ] U1–U4 Umrah supporting
- [ ] O1 share background
- [ ] Real Haram / Nabawi photos (yours or stock)
- [ ] P1–P3 fixed package images, 16:9 (+ 1:1 optional)
- [ ] S8 Packages page header
