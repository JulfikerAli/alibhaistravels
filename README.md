# julfikerali.net

A Jekyll blog, built and hosted free by GitHub Pages.

## Turn the site on

Go to **Settings > Pages**. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
The site appears at https://julfikerali.github.io/alibhaistravels/ after a minute or two.

## Add the domain later

1. Buy julfikerali.net if you don't own it yet.
2. In **Settings > Pages**, type `julfikerali.net` under **Custom domain** and save. Do this before step 3.
3. Where you bought the domain, open its DNS settings. Remove any existing A, AAAA or CNAME records for `@` and `www` that show a parking page (leave MX and TXT records alone), then add:

   | Type  | Name | Value                     |
   |-------|------|---------------------------|
   | A     | @    | 185.199.108.153           |
   | A     | @    | 185.199.109.153           |
   | A     | @    | 185.199.110.153           |
   | A     | @    | 185.199.111.153           |
   | CNAME | www  | julfikerali.github.io |

4. DNS changes can take up to a day. Once GitHub shows the domain check has passed, tick **Enforce HTTPS**.

## Change things

- Site name, tagline, your photo, location and links: `_config.yml`
- Countries you have been to: the `countries` list in `_config.yml`
- Highlight covers on the first page: a square picture named after the country, such as `assets/covers/portugal.jpg`
- Book chapters: one file each in `_chapters`, numbered, such as `_chapters/01-i-me-myself.md`
- Country pages: one file each in `_guides`, such as `_guides/portugal.md`
- Photos on a country page: put them in a folder named after the country, such as `assets/photos/portugal/`
- About text on the first page: `about.md`
- Stories: one file each in `_posts`, named `YYYY-MM-DD-short-title.md`
- Photos: `assets/photos` (every picture there also appears in the Gallery)

The three sample stories explain publishing and photos. Delete them when you're ready.
