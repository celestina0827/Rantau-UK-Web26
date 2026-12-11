# Rantau UK — WEB '26 Hackathon Entry

> **Demo content — fictional organisation.** Rantau UK, its people, history, figures, venues, and contact details in this project are fictional and created for the WEB '26 hackathon.

An interactive storytelling web experience for **Rantau UK** (*Malaysian Diaspora Network UK* / *Rangkaian Anak Rantau Malaysia UK*), following the journey from 1998 to **Festival Rantau 2027** (Sat 12 – Sun 13 June 2027 at Riverside Fields, London — fictional venue)

## Highlights & Interactive Features

* **Five-Stop Journey & Passport**: Navigate across *About*, *History*, *Vision & Mission*, *Committee*, *Festival Rantau 2027*, and *Get involved*, with an *Anak Rantau Passport* stamp tracker and twin-city clock (`Europe/London` and `Asia/Kuala_Lumpur`)
* **Continuous Canvas World & Chapter Micro-Interactions**: Scroll-linked sky, rain, kites, skyline silhouettes, and lanterns on a `<canvas>` backdrop, paired with milestone route lines, a blooming *bunga raya* motif, train-door and stamp-flight transitions, songket weave progress, and a draggable *teh tarik* cord that lights up the *Pasar Malam*.
* **Interactive History & Regional Chapters**: Tear-off milestone sheets from 1998 to 2026, plus a schematic UK regional chapter selector and committee cards.
* **Malay Term Tooltips & Optional Web Audio**: Inline glosses for Malay terms used in the content, browser speech/audio playback, and a client-side Web Audio journey soundtrack.
* **Programme, Grounds Map & Pass Generator**: Browse Saturday and Sunday sessions, save items to *My plan*, explore the five illustrated zones of Riverside Fields with a time scrubber, and print a demo pass on HTML5 `<canvas>` (no backend or personal data storage)

## Project Structure

* `index.html` — Page structure, dialogs, and asset entry points.
* `styles.css` — Layout, responsive rules, themes, and animations.
* `app.js` — Content rendering from `content.json`, passport, mock forms, *My plan*, and canvas pass generator.
* `chapters.js` — Scroll and pointer micro-interactions for *History* and *Vision & Mission*.
* `fx.js` — Journey transitions including train doors, flying stamp navigation, draggable *teh tarik* cord, and songket weave progress.
* `world.js` — Full-page `<canvas>` atmosphere, scroll progression, pointer wind/torch effects, and adaptive quality.
* `scenes.js` — Riverside Fields interactive zone map/scrubber and *Pasar Malam* artwork.
* `audio.js` — Web Audio soundscape and station announcement logic.
* `game.js` — Stop-by-stop navigation helper.
* `cursor.js` — Custom pointer enhancement for pointer/hover devices (falls back on touch or reduced motion).
* `content.json` — Hackathon source content and rules.
* `vercel.json` — Static deployment cache headers.

## Deployment & Rules Notes

* Static frontend project with no backend required; mock forms and buttons do not collect or store real personal data.
* Built against `content.json` (`_version: 2.1 — 26 Nov 2026`), using `#` placeholder links for social handles and `Europe/London` for festival dates and times.

---

### 上传方式小提示

* 如果你在 GitHub 网页端直接上传，可以把上面内容存为本地的 `README.md`，连同其余正式项目文件一起传到 `Rantau-UK-Web26` 根目录（传完之后 Vercel 也会自动触发一次新部署，让仓库里的 `README.md` 同步上去）[cite: 17, 18]。
