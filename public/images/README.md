# Images

Drop content images here. Paths referenced from the JSON data files resolve
against this folder (Vite serves `public/` at the site root).

Expected assets (referenced by the starter JSON):

- `about/portrait.jpg` — your portrait for the About section
- `skills/*.svg` — technology icons (csharp, python, docker, linux, typescript, react …)
- `experience/*.svg` — company logos referenced by `src/data/experience.json`
- `projects/*.png` — project screenshots referenced by `src/data/projects.json`

You can change any of these paths by editing the corresponding file in
`src/data/`.

## Project video & image gallery (optional, any project)

Add either or both to a project in `src/data/projects.json`; projects without
them are unchanged.

```json
"video": { "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX", "title": "Sakina AI demo" },
"gallery": [
  { "src": "/images/projects/sakina/chat.png", "alt": "Chat screen", "caption": "AI chat" },
  { "src": "/images/projects/sakina/architecture.png", "alt": "Architecture diagram", "caption": "Service architecture" }
]
```

- `video.url`: an unlisted YouTube link (watch / youtu.be / embed all work), or a
  path to a self-hosted `.mp4` / `.webm` under `public/`.
- `gallery`: put files under `public/images/projects/<slug>/`. Click a side card
  (or use the arrows, ← → keys, or swipe) to bring it to the front; click the
  front card to enlarge it.
