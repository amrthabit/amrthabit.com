# amrthabit.com

A personal website laid out like an encyclopedia article. English at `/`, Arabic (right to left) at `/ar`.
Plain HTML, CSS and JavaScript: no framework, no packages, no build step.

## Run it

```bash
./serve.py          # http://localhost:8000
```

Needs only Python 3. Edit a file in `site/` and reload.

## Deploy it

```bash
./deploy.sh         # needs the AWS CLI and the amrthabit-deploy profile
```

## The files

- `site/index.html`, `site/ar.html` - the two pages. All the words are here; change both
- `site/site.css` - every style. Light is the default; the Appearance panel sets `data-theme` and `data-font` on `<html>`. Written with logical properties, so the Arabic page mirrors by itself
- `site/site.js` - saved appearance settings, the Appearance panel, a short vibration on controls, and the card pop: a mouse on a card fades it out, grows it, fades in the fuller version and dims the page, all on an exponential curve so it starts almost unseen; turning back cancels at once, and the page holds still while a card is out
- `site/history/NN/` - earlier versions of the site, served as they were
- `site/fonts/`, `site/design/`, `site/ppltally/` - fonts, 20 design mockups, the PPL Tally App Store pages

Anything with the class `more` is hidden on the page and shown only in an opened card.

The Stack column in the Projects table is a snapshot taken on 2026-12-06; update it by hand.
The profile data in the head of each page carries `dateModified`; update it with the text.

## Licence

[site/LICENSE.txt](site/LICENSE.txt): free for people and small organizations, no AI training, third-party files keep their own licences.
