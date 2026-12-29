# Omkar Gurav · Portfolio

[Visit the portfolio](https://omkar2xt.github.io/Portfolio/) · [All repositories](https://github.com/omkar2xt?tab=repositories) · [LinkedIn](https://www.linkedin.com/in/omkar-gurav-715a10268/)

I’m a computer science student in Belagavi, India. I build full-stack applications and cybersecurity tools. My portfolio brings together the projects, experiments and hackathons behind that work.

## Try a project

| Project | What you can do |
| --- | --- |
| [StorePulse AI](https://omkar2xt.github.io/Portfolio/?demo=store#lab) | Change the arrival rate, switch on a second checkout and watch the queue change on a store floor plan. |
| [CyberShield](https://omkar2xt.github.io/Portfolio/?demo=cyber#lab) | Follow a simulated incident from the first alert through isolation and file recovery. |
| [YODHRA](https://omkar2xt.github.io/Portfolio/?demo=yodhra#lab) | Check three fictional campus messages and see how small changes in a domain can signal phishing. |

Each demo uses sample data in the browser. The project case studies explain how the original applications work and link to their source code.

## Explore the site

- Choose **Software** or **Cybersecurity** to change the introduction, featured work, demo order and first résumé. Each view remembers its own theme.
- Press **Ctrl K** or **⌘ K** to jump to a project, section or action. The search icon works on touchscreens.
- Open **Terminal** and enter `help` for portfolio commands. Use the up and down arrows to revisit commands. The terminal only accepts the built-in portfolio commands.
- Choose **All projects** to search by name, technology or category. The saved collection includes 21 public GitHub repositories and five additional projects as of 29 December 2026. The Gemini CLI fork is labeled separately.
- Use the pause control beside the technology strip to stop continuous motion. The site respects reduced-motion preferences.

## Run locally

Extract the ZIP and open `index.html` in a modern browser. Keep the asset and document folders beside it. The site uses HTML, CSS, JavaScript and SVG with no package installation or build step.

GitHub Pages publishes the root of `main`. The empty `.nojekyll` marker keeps the site static. All local assets use relative paths.

## Data and privacy

The archive and activity panel check the public GitHub API for updates. New public repositories appear under **Open source**. The dashboard also checks Codeforces for public contest information. Saved project data and the profile links remain available when those services cannot be reached.

Theme choices, career focus and basic interaction counts stay in the visitor’s browser. The `stats` command only shows activity in that browser. The contact form prepares an email draft for review or copying. It does not store or send the message.

## Source guide

| File | Contents |
| --- | --- |
| `index.html` | Page sections, profile, links, dialogs and inline icons |
| `styles.css` | Themes, responsive layouts, typography and motion |
| `projects.js` | Project descriptions, source links, categories and featured artwork |
| `app.js` | Navigation, filters, project dialogs, theme controls and local time |
| `lab.js` | Sample data and interactive simulations |
| `studio.js` | Career views, case studies, public activity, search, terminal, contact and globe animation |

The two résumé PDFs are under `documents/`. The portrait and monogram are in `assets/`. Project illustrations are in `art/`. DM Sans and DM Mono ship with their SIL Open Font Licenses in `fonts/`. Technology and profile symbols use [Simple Icons](https://github.com/simple-icons/simple-icons). Brand names and trademarks belong to their respective owners.

## Security and mobile support

The site serves its scripts, artwork, fonts and styles locally. Its Content Security Policy restricts external data requests to the public repository list, the LeetCode solution tree and the Codeforces profile. Requests omit credentials and reject redirects. API text is inserted as text, and demo panels use local templates. Browsers that support Trusted Types also enforce the restriction on HTML injection.

Visitors can read public project summaries and download the two public résumés. Only publish information you intend to share. A private project needs a private source repository. If a repository changes visibility, remove any sensitive details from the saved collection and linked documents as well.

The layout adapts to display width, safe areas and phone orientation. On short screens the menu uses two columns. Dialogs and search results scroll independently, and the page supports browser zoom.
