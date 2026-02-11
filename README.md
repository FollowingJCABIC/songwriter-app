# Songwriter Workshop (beginner → intermediate)

A tiny, buildless web app for songwriters:

- Short music-theory lessons written for songwriting (not academia)
- Prompt Studio to generate focused writing constraints
- Drafts saved locally (with export)
- Theory tools (keys/scales/diatonic chords + a roman-numeral progression builder)
- Optional chord playback (Web Audio)

Everything runs in the browser. No account. No backend.

## Run locally

Because this app uses ES modules (`<script type="module">`), most browsers require you to serve it over HTTP (not `file://`).

From this folder:

```sh
python3 -m http.server 5173
```

Then open:

- `http://localhost:5173`

## Your data

- Stored in `localStorage` under the key `songwriter_workshop_v1`
- Use **Drafts → Export** to back up your drafts/state as JSON

## Where to edit content

- Lessons: `src/content/lessons.js`
- Examples: `src/content/examples.js`
- Prompt Studio vocab + progressions: `src/content/promptData.js`

## Notes

- All example lyrics in this app are original. Avoid pasting copyrighted lyrics into drafts; describe techniques instead and write your own material.

