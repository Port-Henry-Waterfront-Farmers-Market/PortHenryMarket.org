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

## Pages

`/` home · `/about` · `/concerts` · `/events` · `/calendar` (+ `/calendar.ics` subscribe feed) · `/vendors` · `/vendor` · `/band-sign-up` · `/volunteer` · `/dog-policy`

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
