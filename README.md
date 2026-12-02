# 2,000 Years of Catholic Commentary on Advent Readings

A static web app exploring historical Catholic commentary on the Scripture
readings for the **Second Sunday of Advent (Year B), 6 December 2026**:

- Isaiah 40:1–5, 9–11
- Psalm 85:9–14 (Psalm 84 in Greek/Latin numbering)
- 2 Peter 3:8–14
- Mark 1:1–8

Built for [poidh bounty #1572](https://poidh.xyz/base/bounty/1572).

## Features

- Reading tabs for all four readings, each with commentary entries
- Historical timeline view and era filter (Church Fathers / Medieval / Modern)
- Side-by-side comparison of two commentators on the same passage
- Search by author, work, theme keyword, or text
- Every entry attributed to its author and work, with a verifiable source link

## Editorial method: quotes vs. summaries

Accuracy is the core design constraint of this project:

- **Direct quote** — a short verbatim excerpt from a public-domain translation
  (e.g., the Nicene and Post-Nicene Fathers translation of Augustine, the 1842
  Catena Aurea translation), verified at the linked source before inclusion.
- **Summary** — our own paraphrase of a real work that we verified exists at
  the linked source. Summaries are never presented as the author's exact words.

Entries whose sources could not be verified were dropped rather than guessed.
Commentary was not required to be Advent-specific, provided it illuminates the
passage, per the bounty brief.

## Sources

Primary sources are linked on every entry in the app. They include:

- Augustine, *Expositions on the Psalms* and *City of God* Book XX (public-domain
  translations via Saintapedia / New Advent editions)
- Jerome, *Commentary on Isaiah*; Aquinas, *Commentary on Isaiah* and
  *Catena Aurea* on Mark 1 (public-domain translations)
- Bede, *Commentary on the Catholic Epistles* and *Commentary on Mark*
- Gregory the Great, *Homilies on the Gospels*
- Bernard of Clairvaux, Advent sermons and the Four Daughters parable tradition
- Aquinas, *Summa Theologiae* Supplement q. 74 (CCEL)
- John Paul II, Benedict XVI, and Francis — Angelus addresses and catecheses
  on vatican.va

## Run locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Files

- `index.html` — app shell, styles, and UI logic
- `data.js` — readings and commentary entries (the dataset)
- `og.png` — Open Graph share image (1200×630)
- `LICENSE` — MIT

## License

MIT. Quoted patristic texts are from public-domain translations; modern papal
texts are summarized, not reproduced, and remain © Libreria Editrice Vaticana —
read them in full at the linked vatican.va sources.
