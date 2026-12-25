# MALEKA Magazine Image Library

Reviewed visually on 2026-12-25. Original uploaded image files were moved (not recompressed or altered) and renamed descriptively. The source image bytes are preserved as Git blobs.

## Editorial images

| New path | Visual subject | Recommended use |
|---|---|---|
| `public/images/magazine/10-ring-guide/engraved-silver-rings.jpg` | Pair of engraved silver rings on dark stone | Ring selection and ring-size guides; illustrative, not a sizing chart |
| `public/images/magazine/05-chain-types/silver-chain-types.jpg` | Several silver chain styles on dark stone | Types of silver chains |
| `public/images/magazine/05-chain-types/silver-chain-closeup.jpg` | Close-up display of multiple chain patterns | Supporting image for chain types |
| `public/images/magazine/05-chain-types/chain-display.jpg` | Hanging chain styles in a display | Supporting image for chain types |
| `public/images/magazine/04-necklace-length/necklace-bracelet-on-model.jpg` | Model wearing a fine necklace and bracelet | Necklace length and styling; crop to the neckline when used |
| `public/images/magazine/07-style/silver-jewelry-styling.jpg` | Model wearing a silver pendant with dark outfit | Styling silver jewelry |
| `public/images/magazine/07-style/silver-accessories-flatlay.jpg` | Watch, rings and bracelet arranged together | Styling and accessory coordination |
| `public/images/magazine/07-style/jewelry-styling-flatlay.jpg` | Watch, rings, bracelet and pendant flat-lay | Styling silver jewelry |
| `public/images/magazine/06-gift-guide/silver-jewelry-gift-box.jpg` | Silver jewelry presented in a dark gift box | Silver jewelry gift guide |
| `public/images/magazine/08-storage/jewelry-storage-case.jpg` | Travel jewelry organizer with separate compartments | Jewelry storage and travel care |
| `public/images/magazine/09-online-shopping/online-jewelry-shopping.jpg` | Jewelry, packaging and smartphone product browsing | Online silver shopping guide |
| `public/images/magazine/reference/luxury-jewelry-display.jpg` | Luxury jewelry showcase | General editorial supporting image |
| `public/images/magazine/reference/necklace-chain-display.jpg` | Display of different chain designs | Necklace and chain articles |
| `public/images/magazine/reference/silver-necklace-display.jpg` | Silver necklaces in a shop display | Necklace articles |
| `public/images/magazine/reference/necklace-wall-display.jpg` | Multiple necklace displays on wall shelves | Necklace articles |
| `public/images/magazine/reference/necklace-showcase.jpg` | Necklace and jewelry showcase | Gift and styling articles |
| `public/images/magazine/reference/bracelet-display.jpg` | Bracelets on a display stand | Bracelet and styling articles |
| `public/images/magazine/reference/jewelry-store-counter.jpg` | Jewelry counter and product cases | General shopping guide; not a product-specific claim |
| `public/images/magazine/reference/vintage-jewelry-display.jpg` | Warm-toned jewelry display | Gift guide / editorial atmosphere |
| `public/images/magazine/textures/brushed-silver-texture.jpg` | Abstract brushed-metal texture | Decorative background only; not an article evidence image |
| `public/images/magazine/textures/embossed-silver-floral-texture.jpg` | Embossed floral silver texture | Decorative background only; not an article evidence image |

## Reviewed but intentionally not used as editorial photos

- `assets/metallic-concepts/`: chrome location pin, gear, calendar, sculptural face, melting clock, chess pieces, liquid-metal forms, chrome hands, folder, pixel dinosaur, toy robot, pill form, cherries, paper airplane, alarm clock, speech bubbles, pixel hand, globe, rounded forms, sports car, spheres, cursor and pointer. These are unrelated conceptual 3D visuals; do not insert them into silver-care or buying-guide articles.
- `assets/reference/not-for-editorial/fayendra-store-interior.jpg` and `assets/reference/not-for-editorial/swarovski-store-interior.jpg`: third-party branded retail interiors, retained for reference only.
- `assets/reference/not-for-editorial/rings-on-currency.jpg`: jewelry staged on banknotes; excluded from editorial use because it gives a misleading luxury/value context.
- Two tiny placeholder text files were moved to `assets/notes/`; they were not image assets.

## Editorial gaps

The reviewed upload set does not contain a reliable close-up of silver tarnish before/after cleaning, a 925/999 hallmark, a rhodium-plating layer, a ring-sizing ruler/mandrel, or necklace-length comparison on a person. Do not imply that the current images demonstrate those facts. Use newly created, accurate explanatory visuals for those topics when needed.

## Image handling

- Keep article images in their topic folders and reference them with root-relative paths beginning `/images/magazine/`.
- Use meaningful Persian alt text in the article data.
- Use `object-fit: cover` only where cropping does not remove the jewelry or relevant detail.
- Keep decorative textures separate from informative editorial images.
