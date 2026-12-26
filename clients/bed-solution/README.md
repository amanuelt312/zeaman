# Bed Solution

Sample website, https://bedsolution.zeaman.dev. `site/` is the finished website.

- Beds, names and texts are in `build.py`; the look is in `style.css`, the moon and the room drawing in `app.js`. After a change run `LIVE=https://bedsolution.zeaman.dev python3 build.py` (needs Pillow). It writes `site/` and a new `?v=` number.
- It goes online on Cloudflare Pages from `site/`. A push here does not put it online.
- `tools/` holds the scripts that made the evening, night and morning pictures. The video frames they use are not in this repository.
- Still to confirm with Bed Solution: bed names, bed widths, and that 0987 666 662 reads SMS.
