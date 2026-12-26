# Zeaman websites

Every website we made, each in its own folder.

| Website | Folder that goes online | Address | Cloudflare Pages name |
|---|---|---|---|
| Our own homepage | `homepage` | https://zeaman.dev | zeaman |
| Bahlen Ethiopia | `clients/bahlen` | https://bahlen.zeaman.dev | bahlen |
| Kebir Noble Menswear | `clients/kebir` | https://kebir.zeaman.dev | kebir |
| Akotet Shoes | `clients/akotet-shoes` | https://akotet.zeaman.dev | akotet |
| Posh Wood Work | `posh-wood-work` | https://posh.zeaman.dev | posh |
| Gold Addis Decor | `clients/gold-addis-decor/public` | https://goldaddis.zeaman.dev | goldaddis |
| Dallol Car Rental | `clients/dallol` | https://dallol.zeaman.dev | dallol |
| Sew'neer Leather | `clients/sewneer` | https://sewneer.zeaman.dev | sewneer |
| Addis Made | `clients/addis-made/public` | https://addismade.zeaman.dev | addismade |
| Fancy Sofa | `clients/fancy-sofa` | https://fancysofa.zeaman.dev | fancysofa |
| Ado Kitchen | `clients/ado-kitchen/public` | https://adokitchen.zeaman.dev | adokitchen |
| Keyborn Studio | `clients/keyborn/public` | https://keyborn.zeaman.dev | keyborn |
| Addis Bouquet | `clients/addis-bouquet` | https://addisbouquet.zeaman.dev | addisbouquet |
| Stylend Rental | `clients/stylend/public` | https://stylend.zeaman.dev | stylend |
| Semir Curtains | `clients/semir` | https://semir.zeaman.dev | semir |
| Hema Plants | `clients/hema-plants` | https://hemaplants.zeaman.dev | hemaplants |
| Heavenly Hiking | `clients/heavenly-hiking/public` | https://heavenly.zeaman.dev | heavenly |
| Fab Beauty Lab | `clients/fab-beauty-lab/public` | https://fabbeauty.zeaman.dev | fabbeauty |
| Habesha Oud | `clients/habesha-oud/public` | https://habeshaoud.zeaman.dev | habeshaoud |
| Bed Solution | `clients/bed-solution/site` | https://bedsolution.zeaman.dev | bedsolution |

All of them are plain HTML, CSS and JavaScript. To see one on your computer, run `python3 -m http.server` in the folder from the table and open http://localhost:8000. For Bahlen, open http://localhost:8000/home.html.

## Putting a website online

All the sites are on Cloudflare Pages. **Saving or merging here does not put anything online.** The files are uploaded by hand from the laptop that is signed in to Cloudflare. In the project folder there, in Git Bash:

```
bash cloudflare/deploy.sh <name> <folder>
```

- `<name>` is the Cloudflare Pages name without `zeaman-`: for example, `kebir` goes to the Pages project `zeaman-kebir`. The homepage is `zeaman`.
- `<folder>` is a copy of the folder from the table, the one that holds `index.html`.
- The `cloudflare` folder with this script is on the laptop and is not saved in this repository yet.
- Sew'neer has videos, which iPhones only play with the extra files in `cloudflare/sewneer` on the laptop.
- `Staticfile` is left over from Railway, the old hosting. Cloudflare does not use it.

## Changing a website

- **Homepage:** the page is `homepage/index.html`, with Amharic in the `data-am` attributes. Colours are at the top of `homepage/style.css`.
- **Kebir, Posh, Bahlen:** edit the files in the folder. The product lists are in `site.js`, `words.js` and `products.js`.
- **Addis Made:** edit `build.mjs`, then run `node build.mjs https://addismade.zeaman.dev`.
- **Gold Addis Decor:** edit `words.mjs`, then run `LIVE=1 node build.mjs`.
- **Fancy Sofa:** edit `shop.js`, then run `node make.mjs`.
- **Akotet, Dallol, Sew'neer:** the pages are written by scripts in `build-files/<name>`, where the products and prices are.
  - Akotet: copy `clients/akotet-shoes` to `build-files/akotet-shoes/public`, run `npm install sharp`, then `node build.mjs https://akotet.zeaman.dev`.
  - Dallol: in `build-files/dallol`, make `src` (everything in `clients/dallol` except the `.html` files and `og`) and copy `og` beside it, then run `node build.mjs https://dallol.zeaman.dev`. The site is written to `public`.
  - Sew'neer: in `build-files/sewneer`, run `node build.mjs ../../clients/sewneer https://sewneer.zeaman.dev`.
- **Ado Kitchen:** edit `words.mjs`, then run `node build.mjs`.
- **Keyborn Studio:** edit `src/words.mjs`, then run `node build.mjs https://keyborn.zeaman.dev`.
- **Stylend Rental:** the dresses are at the top of `build.mjs`. Run `node build.mjs https://stylend.zeaman.dev`, then `node src/og.mjs` for the link pictures.
- **Heavenly Hiking:** edit `facts.mjs`, then run `node make.mjs`.
- **Fab Beauty Lab:** edit `make.mjs`, then run `node make.mjs`.
- **Habesha Oud:** edit `build.mjs`, then run `node build.mjs https://habeshaoud.zeaman.dev`, then `node og.cjs` for the link picture.
- **Bed Solution:** edit `build.py`, then run `LIVE=https://bedsolution.zeaman.dev python3 build.py` (needs Pillow).
- **Addis Bouquet, Semir, Hema Plants:** the scripts are in `build-files/<name>`. Run these there:
  - Addis Bouquet: edit `flowers.mjs`, then run `node make.mjs ../../clients/addis-bouquet https://addisbouquet.zeaman.dev`.
  - Semir: the texts are at the top of `build.py`. Run `python3 build.py ../../clients/semir https://semir.zeaman.dev`.
  - Hema Plants: edit `plants.mjs`, then run `node build.mjs ../../clients/hema-plants https://hemaplants.zeaman.dev`, then `node og.cjs ../../clients/hema-plants` for the link pictures (needs Playwright).

After changing a CSS or JavaScript file, raise the `?v=` number where the page links to it (or `V` in the build script), so visitors get the new file.
