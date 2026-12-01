# Al Hizb website

Arabic/English static website for Al Hizb. It includes the landing page, feature overview, screenshots, installation documentation, and privacy policy.

**Live site:** https://oussamatabdev.github.io/al-hizb-website/  
**Android download:** [Latest APK](https://github.com/OussamaTabDev/al-hizb-website/releases/latest/download/app-release.apk)

## Run locally

No Node.js, package installation, build step, or backend is required. From this directory, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Stop the server with `Ctrl+C`.

## Publish / deploy

The `Deploy GitHub Pages` workflow publishes the repository root whenever a commit is pushed to `main`, and can also be run manually from the Actions tab.

To enable it on a newly created repository:

1. Open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` or run the workflow manually.

The site uses relative asset and page links, so it works both at the GitHub Pages project URL and on a custom static host. No build output needs to be generated.

## Android download releases

The APK is mirrored from the private [`OussamaTabDev/azan-simple-page`](https://github.com/OussamaTabDev/azan-simple-page) release into this public website repository. The site's download buttons use this repository's latest `app-release.apk`, and the visible version is read from this repository's GitHub Releases API.

To enable automatic mirroring, create a fine-grained personal access token with access to **only** `OussamaTabDev/al-hizb-website` and **Contents: Read and write**, then add it as the `WEBSITE_RELEASE_TOKEN` Actions secret under **Settings → Secrets and variables → Actions** in the private `azan-simple-page` repository. Each new `v*` app release will then upload its APK to the matching public website release. Without the secret, the Android release still succeeds and the workflow logs a warning.

## Contents

- `index.html` — landing page
- `docs.html` — app and website documentation
- `privacy.html` — privacy policy
- `assets/` — styles, scripts, font, logo, and screenshots
- `.github/workflows/pages.yml` — GitHub Pages deployment

## Website source

This repository contains the website only. The Android application is distributed as an APK release; this repository does not contain its Android source or signing keys.
