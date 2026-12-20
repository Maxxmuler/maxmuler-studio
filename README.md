# Maxmuler Studio

Portfolio of **Maxmuler Studio**: video, documentary, graphic & motion design, audio & music, web and app development, and AI creative work.

## Edit content

All content lives in one file, `assets/data.js`. The website (`index.html`) and the CV (`cv.html` and `cv.pdf`) both read it, so a change there updates both.

- `PROFILE`: name, title, contact, summary, experience, education and training (About section and CV)
- `SHOWREEL`: your best video (YouTube or Google Drive link)
- `WORKS`: each project has a category (`cat`, which becomes its folder), title, client, challenge, action, result, a `video` link (YouTube or Drive), an `img` thumbnail and a `live` link for web and app work
- `SKILLS`: the skills that scroll in the marquee
- `KIT`: the Toolkit section, with every app and its level (95 Expert, 80 Advanced, 60 Intermediate, 40 Basic)

Everything else marked `EDIT` in `index.html` (social links, photo) can be changed in place.

## CV

- `cv.html` lays out the CV from `assets/data.js`; open it in a browser and use **Save as PDF** for a fresh copy any time.
- `cv.pdf` is what the **Download CV** button serves. The `Build CV PDF` GitHub Action (`.github/workflows/cv.yml`) prints it again and commits it whenever `assets/data.js` or `cv.html` changes on `main`.
- Personal details such as phone number, NID, date of birth and home address are deliberately left out, because the CV is public.

## Hosting

Served by GitHub Pages from the `main` branch. It's a static site, so there's no build step for the pages themselves.
