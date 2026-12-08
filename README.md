# RedRose launcher privacy website

A standalone, buildless website for GitHub Pages. The dark surfaces, red default accent, blurred logo background, and supplied application logo match RedRose launcher. It describes only the Google Play edition (`com.redrose.launcher`).

## Public contact details

The public developer name is **UndrDsk0M** and the privacy/support email is **privacy@example.com**. Both are included in `contact.js` and directly in `index.html`, so the contact information also works without JavaScript. Keep those two files consistent if the public details change. The page uses the dedicated support address; no private contact address is included.

Review the text against the exact app version you release, your intended age audience, support-email practices, Android backups, and third-party service terms. This draft records current code behavior, including weather requests, local caches, notification suppression, lock-screen display, imported books, and disabled lyrics. It is not a certification of Play compliance and does not replace Play Console declarations or required in-app consent.

## Publish as its own GitHub repository

1. Create a public repository such as `redrose-privacy`. Upload the **contents of this folder** to the repository root. Include `index.html`, `styles.css`, `contact.js`, `site.js`, `assets/`, and `.nojekyll`.
2. Open the repository’s **Settings → Pages**. For the simplest setup, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. No Node installation or build command is needed.
3. Alternatively, include the supplied `.github/workflows/pages.yml` and choose **GitHub Actions** as the Pages source. The workflow assumes this folder is the repository root. Do not use both publishing methods at the same time.
4. Your URL will look like `https://YOUR_USERNAME.github.io/redrose-privacy/`. Copy GitHub’s actual published URL into Play Console’s Privacy policy field and the app’s Settings/About privacy link.

All assets use relative paths, so both project sites and custom domains work. No fonts, analytics, or script libraries are fetched from a third-party CDN. GitHub itself logs hosting requests; the policy explains this.

If publishing from the existing launcher repository instead, configure a workflow to upload `privacy_site/`, rather than exposing the entire repository as a Pages artifact. The workflow in this folder is intended for a separate website-only repository.

## Preview locally

```sh
cd privacy_site
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173`. Anchors work without JavaScript; JavaScript adds the configurable contact details and the active policy-section indicator. A self-contained conversation preview is in `preview/` and is not needed for publication. Its navigation shows one policy section at a time to keep the preview compact; the published page displays the complete policy as a continuous document.

## Files

- `index.html`: complete policy and semantic page layout.
- `styles.css`: responsive theme, red blur, focus and print styles.
- `contact.js`: public identity and email configuration.
- `site.js`: contact rendering and section navigation.
- `assets/redicon.png`: original app logo, unchanged.
- `assets/preview-logo.png`: smaller version of the same logo for the favicon/preview.

Reference requirements and services:

- https://support.google.com/googleplay/android-developer/answer/10144311
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://open-meteo.com/en/terms

## License

This project is licensed under the [MIT License](LICENSE).
