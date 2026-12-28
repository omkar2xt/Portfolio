# Omkar Gurav | Portfolio

## Open on Windows

1. Right-click the ZIP and choose **Extract All**.
2. Open the extracted folder and double-click **index.html** in Chrome, Edge, Firefox or Safari.

No installation, account, build step or API key is required. Keep all folders next to index.html. The site uses relative paths and works at a domain root or a GitHub Pages project path.

## Publish on GitHub Pages

1. If replacing the older site, back up the current project first. To keep the earlier work accessible, use a new repository or a separate branch that preserves the original main branch.
2. Place index.html, the CSS, the JavaScript and every asset folder at the root of the branch you intend to publish. Avoid nesting them one directory deeper.
3. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, pick that branch and **/(root)**, then save.

Before public release, review both résumé PDFs. They include the phone number and email address from the original documents. The private activity record is excluded. The contact link opens a mail application. Copying the address may require HTTPS or localhost. If clipboard access is blocked, the site selects the address for manual copying.

## Edit the portfolio

- **index.html** contains the introduction, contact links, experience, education, hackathons, inline icons and the portrait clipping path.
- **projects.js** holds all curated entries. The entries with an art field appear in the featured grid. Use an exact repository name in repo, or set url for a collaboration. Omit both fields for work that has no public source link.
- **styles.css** contains the palette, layouts, motion settings, dark theme and breakpoints.
- **app.js** handles the project archive, search, dialogs, navigation, theme, local time and motion controls.
- **documents/** holds both original one-page résumés. Keep the filenames or update their links in index.html.
- **art/** contains original, illustrative vector covers. The QR pattern is decorative. The covers are illustrations, not live project screenshots.
- **assets/** contains the original portrait from the previous portfolio, the monogram and a subtle grain texture. The portrait mask matches this specific photo.
- **fonts/** contains DM Sans and DM Mono with their SIL Open Font License files. Technology and profile symbols use Simple Icons (CC0 1.0, https://github.com/simple-icons/simple-icons). Brand names and trademarks belong to their respective owners.

## How the archive works

The offline snapshot includes the 20 public repositories found under omkar2xt on December 28, 2026, including the labeled Gemini CLI fork. It also includes the CogniCode collaboration, AcademIQ and three projects embedded in the older portfolio. The public URLs for those early projects point into the original main.js.

Opening **All projects** checks the public GitHub API once per page load for additional repositories. The browser sends no authentication credentials. If the API is unavailable, rate-limited or offline, all 25 local entries remain searchable. New repositories appear under Open source. Edit projects.js to categorize them, add custom text or remove an entry that is no longer public. No private repositories or account tokens are in the archive.
