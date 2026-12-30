# ff-web

The website for our family fantasy football league. It's a Jekyll site, so GitHub Pages builds it by itself whenever `main` changes.

This repository is public, history included. Use first names only, and ask people before adding their photo.

## Updating the site

| To change | Edit |
| --- | --- |
| News on Home | Add a file to `_posts`, named `2026-12-29-short-title.md` |
| "Week 16 edition" and the standings heading | `_data/home.yml` |
| Weekly scores | `_data/games/2026.yml`, one line per game |
| A team's name, picture, bio or finish | Its file in `_teams` |
| The bio questions | `_data/bio_questions.yml` |
| Draft order and keepers | `_data/draft.yml`, and change `updated` each time |
| Rules | `rules.html`, and change `updated` at the top |

Records, points, high scores, winning streaks and league records are worked out from the scores, so you never type those in.

### News

Each story is a file in `_posts`. The News page groups them by `week`, so old stories stay there. Leave `week` out for an offseason story.

- `title` and `summary` are required. Write the full story below the second `---`, and the headline links to it.
- `lead: true` makes it the week's big story. Home shows the newest one.
- Home also shows the three newest other stories. Use `order` to sort stories that share a date.
- `image` is the headline picture, 1344 by 768, in `assets/img/news`. Add `image_alt` to describe it, and `caption` if you want one.
- When someone shares a link, the preview shows the newest `lead` story's picture. A story's own link shows its own picture. Use a JPG, because previews don't show SVGs.
- Under each story, Previous goes back in time and Next goes forward, by date. Stories from the same day run from the highest `order` up to the `lead` story. The links update by themselves.
- `byline` adds the reporter's name, and the note that the details are made up.

### Pictures

- Team pictures go in `assets/img/teams`. Put the file name in the team's `avatar` line. With no picture, the site draws a helmet.
- Photos of managers go in `assets/img/people`. Put the file name in the team's `photo` line, and the card on their page flips over to show it.

### A new season

1. Add a scores file, such as `_data/games/2027.yml`.
2. Add a 2027 entry at the top of `seasons` in every team file. `finish` is their place in the standings.
3. Change `season` in `_config.yml`.

## Previewing on your computer

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/ff-web/.

## Fonts

The fonts in `assets/fonts` are open source. Their licenses are next to them.
