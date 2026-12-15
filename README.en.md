# Frontend Design Spec

[简体中文](README.md) · English · [MIT](LICENSE) · [Releases](https://github.com/lgl127498/frontend-design-spec/releases)

[![From a brief to a working prototype. Try the event registration demo.](docs/media/cover-en.png)](https://lgl127498.github.io/frontend-design-spec/demo/PREVIEW.html)

**[Try the page studio](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html) · [Try the prototype](https://lgl127498.github.io/frontend-design-spec/demo/PREVIEW.html) · [Explore 100 UI examples](https://lgl127498.github.io/frontend-design-spec/) · [Compare two mobile dialogs](https://lgl127498.github.io/frontend-design-spec/gallery/?compare=M04,M05&device=mobile&live=1)**

Describe a page to your coding assistant. Test the flow in a browser, choose what to change, then hand off the interaction rules and acceptance criteria. The public demo and gallery work without installation. The demo UI and catalog are in Chinese. The Skill asks your assistant to respond in your language.

## Get a recommendation

In the [studio](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html), enter a brief and select **推荐方案**. Open a component link to try it, inspect the rationale, then select **引用方案** to copy a prompt. Review the original brief included in that prompt.

```text
$frontend-design-spec recommend Mobile class booking for a yoga studio. Pick a date and time first. Warm colors, no popups.
```

The studio and CLI match nine scenarios with local rules. Four base templates and five additional interactive scenes are available. Component samples open separately. Your assistant adapts the recommendation to the actual project. Share links and exported templates omit the brief.

## Try a page before installing

[Open the mobile product page](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?ids=PG03,VS03,CL03,TY02&device=mobile). Choose a lamp color and add it to the bag. Change the palette and check that the selection stays intact. Combine 4 templates, 4 styles, 6 palettes and 3 system font pairings. Use **引用方案** for a generation or revision prompt and **导出 HTML** for a standalone demo. Sharing includes only built-in IDs and device mode. Exports start with fresh sample data.

```text
$frontend-design-spec Compare PG03 with VS02 and VS03 on mobile
$frontend-design-spec edit Apply CL02 to this page. Keep layout and content.
```

## See what one brief produces

```text
$frontend-design-spec full Design a mobile registration page for an electronic music event. Let me choose a session, join a waitlist if full, and undo my choice. Support desktop too.
```

In the [demo](https://lgl127498.github.io/frontend-design-spec/demo/PREVIEW.html), select September 19 and press **加入候补** to join the waitlist. Your position is 4. Choose **设计选样 → 紧凑版** and close the dialog. Your position stays the same. This example uses synthetic data and resets on reload.

| Output | What to try |
| --- | --- |
| [PREVIEW.html](https://lgl127498.github.io/frontend-design-spec/demo/PREVIEW.html) | Run the flow offline and try a second layout. Both documents are embedded. |
| [GUIDE.md](examples/04-live-set/GUIDE.md) | Find the region to change and copy a revision prompt. |
| [DESIGN.md](examples/04-live-set/DESIGN.md) | Check availability rules, design tokens and four acceptance scenarios. |

## Install in your project

**With your assistant** — Paste the following into a project chat that can access GitHub and write files.

```text
Install the entire skills/frontend-design-spec folder from https://github.com/lgl127498/frontend-design-spec into this project. Use .agents/skills/ for Codex or .claude/skills/ for Claude Code. Keep any existing version intact. Verify SKILL.md and ui-library/library.html, then show the installation path and a sample invocation.
```

**With the terminal** — Run one command from your project root. These commands use [Skills CLI](https://github.com/vercel-labs/skills), Git, npm and Node.js 22.20+. They copy the default branch and skip prompts. Back up local edits first.

Codex

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a codex -p --copy -y --no-telemetry
```

Claude Code

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a claude-code -p --copy -y --no-telemetry
```

**Without Node.js** — Download [the standalone ZIP](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.11.0/frontend-design-spec-v0.11.0-skill.zip). Extract the whole `frontend-design-spec/` folder into your project's `.agents/skills/` or `.claude/skills/`. Open `ui-library/library.html` inside that folder to browse offline.

Start a new project session. In Claude Code use `/frontend-design-spec` in place of `$frontend-design-spec`. Both project installation paths have been tested. Model execution depends on the host and its credentials. See [compatibility notes](docs/compatibility.md).

## Start small

```text
$frontend-design-spec styles Compare M04 and M05 on mobile.
$frontend-design-spec quick Design a copy confirmation.
$frontend-design-spec spec Define search suggestions and keyboard behavior.
$frontend-design-spec preview Prototype a notification center.
$frontend-design-spec edit Switch my event page to the compact layout. Preserve the waitlist position.
```

The [component catalog](skills/frontend-design-spec/ui-library/CATALOG.md) has 24 categories. Use IDs to keep a choice consistent across conversations. The Skill uses local files and requires no separate server. The online gallery serves static examples. Your assistant generates your project files.

## Contribute

Use Node.js 18+ for `npm run validate` and `npm test`. The browser checks in `npm run ui:verify` require Python Playwright with Chromium. Packaging with `npm run release:build` also needs `zip` and `unzip`.

[Report an issue](https://github.com/lgl127498/frontend-design-spec/issues) · [Contributing](CONTRIBUTING.md) · MIT © linguoliang
