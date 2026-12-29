# Godknows.org

Static website for **Godknows.org**, the Christ-centered ministry of Pastor Alex Licea, founder, pastor, and teacher, based in Ensenada, Baja California, Mexico.

Godknows.org and Ministerios El Faro del Alma (“Lighthouse to the Soul”) are one ministry.

The site is plain HTML, CSS, and a little JavaScript. It is meant to be hosted free on GitHub Pages at [https://godknows.org](https://godknows.org).

## What this site includes

- English and Spanish, with an EN/ES toggle. No external translation service.
- A welcome, a short About section, one Latest post dated December 29, 2026, and Facebook links.
- No quote-book archive, no calendar, and no 365-day content.

Always write **God** with a capital G, including **Godknows.org**.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Add a future post

See [posts/README.md](posts/README.md). In short: copy the marked `<article class="post">` block in `index.html`, put the newest post first, and keep both languages.

## GitHub Pages

Publish from the `main` branch, root folder (`/`).

If Pages is not already on:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set the branch to **main** and the folder to **/ (root)**.
5. Click **Save**.

The project preview URL is:

[https://pastorsocalal.github.io/godknows-site/](https://pastorsocalal.github.io/godknows-site/)

This repository includes a `CNAME` file with:

```
godknows.org
```

After Pages is enabled, confirm **Settings → Pages → Custom domain** shows `godknows.org`. Do not change DNS until you are ready to point the domain at GitHub Pages.

## GoDaddy DNS records (later)

Do these only when you are ready to put Godknows.org on GitHub Pages. This repository does not change DNS.

At GoDaddy, for the apex domain `godknows.org`, replace the current website **A** records with these four GitHub Pages addresses:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

For `www`, use:

| Type | Name | Value |
| --- | --- | --- |
| CNAME | www | pastorsocalal.github.io |

Keep the existing Microsoft 365 email records untouched. That includes **MX**, **SPF TXT**, **autodiscover**, **lyncdiscover**, **sip**, and **SRV** records. Change only the website A records and the `www` CNAME.

DNS changes can take a while to propagate. After GitHub sees the domain, turn on **Enforce HTTPS** in **Settings → Pages** if it is not already on.

## Copyright

© 2026 Godknows.org · Ministerios El Faro del Alma
