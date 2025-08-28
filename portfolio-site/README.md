# Portfolio Website (Static)
A lightweight, single‑page portfolio you can deploy on GitHub Pages. No build tools required.

## How to use
1. Edit **content/works.json** to add your projects (title, role, year, tags, description, thumbnails, and links).
2. Replace images in **assets/** (keep filenames or update the JSON).
3. Open **index.html** locally to preview. Double‑click to open in your browser.
4. Deploy to GitHub Pages (instructions below).

### Adding a video
- In `works.json`, set `embed` to a YouTube/Vimeo iframe. Example:
```json
"embed": "<iframe src=\"https://player.vimeo.com/video/123456\" frameborder=\"0\" allow=\"autoplay; fullscreen\" allowfullscreen style=\"width:100%;height:100%\"></iframe>"
```
- Or set `still` to a high‑res image and add a `links` entry like `"Watch": "https://vimeo.com/..."`

### Tags/Filters
- Add any tags you like. The filter bar auto‑populates.

## GitHub Pages deploy
1. Create a new repository on GitHub (e.g., `portfolio`).
2. Upload all files in this folder to the repo root.
3. In the repo, go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, select `main` and `/ (root)`.
5. Save — after a minute you’ll get a URL like `https://USERNAME.github.io/REPO`.

## Custom Domain (optional)
- In **Settings → Pages**, add your domain, then create a `CNAME` with your DNS (e.g., `www` → `USERNAME.github.io`).

## Contact Form
- The built-in form uses Netlify’s static form handling if you host on Netlify.
- For GitHub Pages, replace the form with your email link, Formspree, or a Google Form.

## Styling
- Edit colors and spacing in `styles.css`. The layout is responsive and accessible.
