# PortHenryMarket.org

Website for the Port Henry Waterfront Farmers' Market and Summer Concert Series, built with Jekyll and hosted on GitHub Pages.

## Updating the site each season

Everything that changes year to year lives in a few plain-text files. Edit them right on github.com and the site rebuilds in about a minute.

| What | File |
|---|---|
| Season year, first/last Friday, hours, address, links | `_config.yml` (the `season:` and `location:` sections) |
| Each Friday's band and events (drives the calendar, lineup and "Next Friday" card) | `_data/season.yml` |
| Special events (car shows, cook-off, holidays) | `_data/events.yml` |
| Vendor list | `_data/vendors.yml` |
| Photos (hero, market, stage, sunset ...) | `assets/img/photos/` + alt text in `_data/photos.yml` |
| Sponsors strip | `_data/sponsors.yml` |
| Real quotes from shoppers, vendors, bands | `_data/testimonials.yml` |
| Top announcement bar, menu | `_config.yml` (`announcement:`, `nav:`, `nav_cta:`) |

When the band lineup is final, set `schedule_published: true` in `_config.yml` to hide the "lineup coming soon" notices.

### Add a band to a Friday

```yaml
- date: 2027-07-09
  band: "Ursa and the Major Key"
  band_url: https://www.facebook.com/...
  genre: Folk rock
  events: [michigan-sauce]
```

### Add a vendor

```yaml
- name: Example Farm
  category: Produce
  town: Moriah
  description: Vegetables, berries and cut flowers.
  url: https://example.com
```

## Adding photos

Every picture spot on the site is a named **photo slot**. Until a photo is
added, the slot shows a matching illustration, so the site always looks finished.

1. Save the photo as a JPG named after its slot and put it in `assets/img/photos/`:

   | Slot file | Where it shows |
   |---|---|
   | `hero.jpg` | Big background behind the home page headline (also used for social sharing previews) |
   | `market.jpg` | Home: "The Farmers Market" · Vendors page header |
   | `stage.jpg` | Home: "The Summer Concert Series" · Concerts page header |
   | `sunset.jpg` | Home gallery · Events page header |
   | `produce.jpg` | Home gallery · Plan Your Visit header |
   | `crowd.jpg` | Home gallery |
   | `car_show.jpg` | Home gallery · Car Show on the Events page |
   | `vendors.jpg` | Become a Vendor page header |
   | `band.jpg` | Band sign-up page header |
   | `volunteers.jpg` | Volunteer page header |

2. Update that slot's `alt:` text in `_data/photos.yml` (a short description for screen readers).
3. Commit. The site picks the photo up on the next build; no code changes needed.

Tips: landscape, around 1600 px wide (2400 px for `hero.jpg`), JPG under ~400 KB.
Most slots crop to an arch or square, so keep the subject near the middle.
To use a different file name or format, set `file:` for the slot in `_data/photos.yml`.
Any event in `_data/events.yml` can show a photo slot on the Events page with `photo: <slot>`.

## Things to fill in

- `_data/testimonials.yml`: real quotes (with permission). Each one appears on the
  home, vendor or band page depending on `audience:`. Nothing shows until you add some.
- `_data/sponsors.yml`: concert sponsors, with optional logos in `assets/img/sponsors/`.
- `_data/vendors.yml`: this season's vendors as they're approved.
- `_data/season.yml`: bands for each Friday, then `schedule_published: true`.

## Design notes

Colors come from the logo (slate navy, lake blue, terracotta, gold) and live as
CSS variables at the top of `assets/css/style.css`; text colors there are checked for
WCAG AA contrast. Fonts are Bricolage Grotesque (headings), Fraunces italic (accents)
and Inter (body) from Google Fonts. No frameworks: one CSS file and one small JS file.
Inner pages use `layout: page`; front matter sets the header (`heading`, `eyebrow`,
`lede`, `tone`: lake | market | peach | stage | dusk, `photo`, `hero_cta`, `compact`).

## Pages

`/` home · `/about` (Plan Your Visit) · `/concerts` · `/events` · `/calendar` (+ `/calendar.ics` subscribe feed) · `/vendors` · `/vendor` · `/band-sign-up` · `/volunteer` · `/dog-policy`

Old HubSpot addresses are kept, and `/vendor-sign-up` redirects to `/vendor`.

## Run locally

```sh
bundle install
bundle exec jekyll serve
```

## Going live

1. Repo Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
2. While testing, the site runs at https://port-henry-waterfront-farmers-market.github.io/PortHenryMarket.org/. To switch to the real domain, set `baseurl: ""` in `_config.yml` and add a `CNAME` file containing `www.porthenrymarket.org`.
3. At the DNS provider: `www` CNAME → `port-henry-waterfront-farmers-market.github.io`, and apex A records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. Back in Settings → Pages, tick **Enforce HTTPS** once the certificate is issued.
