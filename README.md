# BuildBox

**Everything I've Built. One Place.**

A responsive personal digital portfolio and project showcase for Shashwat.

## Features
- Responsive mobile-first layout
- Projects loaded from `data/projects.json`
- Search and category filters
- Project detail dialogs
- Website and download links
- Achievements / development milestone timeline
- GitHub and email contact links
- No backend or API keys required

## Publish with GitHub Pages
1. Create a **public** repository named `BuildBox.in` under `Shashwat0213`.
2. Upload all files and folders from this ZIP to the repository root (not inside an extra nested folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages deployment. Expected URL: `https://shashwat0213.github.io/BuildBox.in/`.

## Updating projects
Edit `data/projects.json`. Add an object to the `projects` array with:
`id`, `name`, `category` (`website`, `app`, or `ai`), `description`, `status`, `monogram`, `visual`, and available `website`, `download`, and `source` URLs.

## Notes
- The NEXUS APK field is intentionally blank because the supplied GitHub release asset URL was time-limited and has expired. Add a permanent release URL when available.
- CineVault's Android download URL has not yet been supplied.
- Milestones are labelled as development milestones, not externally verified awards.
