# Zeaman websites

Every website we made, each in its own folder.

| Website | Folder | Address | Railway project |
|---|---|---|---|
| Our own homepage | `homepage` | https://zeaman.dev | zaman |
| Bahlen Ethiopia | `clients/bahlen` | https://bahlen.zeaman.dev | bahlen |
| Kebir Noble Menswear | `clients/kebir` | https://kebir.zeaman.dev | kebir |
| Akotet Shoes | `clients/akotet-shoes` | https://akotet.zeaman.dev | akotet |
| Posh Wood Work | `posh-wood-work` | https://posh.zeaman.dev | posh-wood-work |
| Gold Addis Decor | `clients/gold-addis-decor` | https://goldaddis.zeaman.dev | gold-addis-decor |
| Dallol Car Rental | `clients/dallol` | https://dallol.zeaman.dev | dallol |
| Sew'neer Leather | `clients/sewneer` | https://sewneer.zeaman.dev | sewneer |
| Addis Made | `clients/addis-made` | https://addismade.zeaman.dev | addis-made |
| Fancy Sofa | `clients/fancy-sofa` | https://fancysofa.zeaman.dev | fancy-sofa |
| Hema Plants | `clients/hema-plants` | https://hemaplants.zeaman.dev | none, Cloudflare Pages |

All of them are plain HTML, CSS and JavaScript. To see one on your computer, run `python3 -m http.server` in its folder and open http://localhost:8000. For Bahlen, open http://localhost:8000/home.html. For Addis Made and Gold Addis Decor, run it in the `public` folder.

## Before you move or rename anything

- Railway uses these folder names, so moving or renaming a folder can take its site down.
- `Staticfile` tells Railway to show only the `homepage` folder on zeaman.dev. Keep it, or the client folders will open there too.
- Kebir, Akotet, Posh, Gold Addis, Dallol, Sew'neer, Addis Made and Fancy Sofa were put online from their own `claude/project-thread-...` branches. Do not delete those branches while Railway uses them.
- Bahlen was uploaded to Railway straight from a computer, so a change to `clients/bahlen` does not go online by itself.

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
- **Hema Plants:** plants and texts are in `build-files/hema-plants` (`plants.mjs` and `build.mjs`). There, run `node build.mjs ../../clients/hema-plants https://hemaplants.zeaman.dev`, then `node og.cjs ../../clients/hema-plants` for the link pictures (needs Playwright).

After changing a CSS or JavaScript file, raise the `?v=` number where the page links to it (or `V` in the build script), so visitors get the new file.
