# Fanda Gong — Photography portfolio

A static, multi-page portfolio site. No build step: open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Pages

| Page | File | Interactive piece |
|---|---|---|
| Home | `index.html` | Contact sheet of series with grease-pencil hover; index with floating previews |
| Artist bio | `about.html` | Exposure-triangle simulator (aperture, shutter, ISO) |
| Food photography | `food.html` | Magnifying loupe on the gallery; drag-and-drop flat-lay styling table |
| Cockatoo Island | `cockatoo-island.html` | Island map with location hotspots; colour vs monochrome slider |
| Indoor portraits | `indoor-portraits.html` | Lighting studio: drag the key light, Rembrandt/split/loop/butterfly presets |
| Outdoor portraits | `outdoor-portraits.html` | Time-of-day dial that regrades the gallery (golden hour, blue hour…) |
| Photojournalism | `photojournalism.html` | Horizontal story reel; pick three frames for a newspaper front page |
| Photograms & cyanotypes | `photograms-cyanotypes.html` | Sun-print simulator: arrange objects, expose, wash |
| Modernism & surrealism | `modernism-surrealism.html` | Exquisite-corpse composite from three photos; 3D tilt gallery |
| Light photography | `light-photography.html` | Light-painting canvas with torch, sparkler and orb brushes |

All pages share a filterable masonry gallery, a full-screen viewer (arrow keys, swipe, zoom, thumbnails),
an aperture page transition, a custom cursor and previous/next series links.

## Adding your photos

Until you add photos, each frame shows a generated placeholder plate. Drop JPEGs into the matching folder,
numbered in gallery order, and they replace the placeholders automatically:

```
images/food/01.jpg, 02.jpg, …
images/cockatoo/01.jpg, …
images/indoor/   images/outdoor/   images/journalism/
images/cyanotype/   images/modernism/   images/light/
images/about/portrait.jpg      ← your portrait on the bio page
```

The first photo of each folder (`01.jpg`) also becomes that series' frame on the home page contact sheet.

To change titles, captions, tags (the filter buttons) or the number of photos, edit the `window.PHOTOS` list
near the bottom of each page. Each entry looks like:

```js
{ t: 'Title', c: 'Caption', tag: 'Filter group', r: 1.5, y: '2026' }
```

`r` is the placeholder's aspect ratio (width ÷ height); it is ignored once a real photo loads.
To use a different file name, add `src: 'images/food/my-photo.jpg'`.

Edit the bio text directly in `about.html`.

## Structure

```
css/style.css   shared look (darkroom palette; each series sets its own accent colour)
js/main.js      header, footer, gallery, lightbox, cursor, transitions, loupe
js/art.js       generative placeholder plates, one style per genre
```
