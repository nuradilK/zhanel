# ZHANEL · Pitch Deck

A little frontend-only pitch deck — pitching Zhanel to the cybersecurity world (with love).

**Live:** https://nuradilk.github.io/zhanel/

## Adding photos (optional)

The deck has three styled placeholders. Drop in images with these exact names and they appear
automatically — no code changes needed. If a file is missing, the styled placeholder just stays.

| File                  | Where it shows            |
| --------------------- | ------------------------- |
| `assets/cover.jpg`    | Cover slide (portrait)    |
| `assets/her.jpg`      | "Intangibles" slide       |
| `assets/retriever.jpg`| Testimonial avatar (you)  |

Square or portrait images look best. Then commit & push:

```bash
git add assets && git commit -m "Add photos" && git push
```

## Navigation

- **← / →**, space, or page keys
- on-screen **‹ ›** buttons
- click the left / right side of the screen (desktop)
- **swipe** on mobile
- click the **dots** to jump

Share a specific slide with `...github.io/zhanel/#slide-12`.

## Tech

Pure HTML + CSS + JS. No build step, no dependencies (just Google Fonts via CDN).
`index.html` · `styles.css` · `script.js`.
