# <img src="skills/frontend-design-spec/assets/lgl.png" width="34" height="34" alt="LGL" align="absmiddle"> Frontend Design Spec

**Try the interaction first. Then give your AI assistant the prompt.** Explore 36 motion demos and 100 components without signing in or installing anything.

[Try drag and drop](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX24) · [Compare three designs](https://tomorrow-wksp.github.io/gallery/directions-bean.html?utm_source=github) · [Browse components](https://tomorrow-wksp.github.io/gallery/index.html?utm_source=github) · [Install](#install-in-your-project) · [ZIP](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.30.0/frontend-design-spec-v0.30.0-skill.zip) · [简体中文](README.md)

[![Six live UI interactions, from drag and drop to a day–night transition](docs/media/motion.gif)](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX24)

**Try it in 20 seconds.** Drag the last task to the top. Before you let go, press Esc to cancel. Open **查看提示词** (View prompt), copy it and tell your AI assistant what’s different about your project.

> On mobile, let me drag the handle to reorder a task and swipe the text to scroll. Restore the previous order if saving fails.

Star this repo to find the examples again. [Explore the interactive homepage](https://tomorrow-wksp.github.io/?utm_source=github) or [get the Skill on skills.sh](https://skills.sh/lgl127498/frontend-design-spec/frontend-design-spec).

## One brief, three directions

[Edit a postcard](https://tomorrow-wksp.github.io/gallery/directions-post.html?utm_source=github) · [Explore chocolate](https://tomorrow-wksp.github.io/gallery/directions-bean.html?utm_source=github) · [Read a simulated tide table](https://tomorrow-wksp.github.io/gallery/directions-tide.html?utm_source=github)

[![One chocolate tasting brief with landscape, packaging and close-up layouts](docs/media/directions-bean.png)](https://tomorrow-wksp.github.io/gallery/directions-bean.html?utm_source=github)

Use `$frontend-design-spec directions` in v0.30.0 for [three art directions for the same brief](skills/frontend-design-spec/references/brand-directions.md). Try “Create three working homepages for a neighborhood repair studio. Keep the same content and inquiry flow. Put all three in one offline preview.” Ask for concepts only to keep the work in chat.

## Review an existing interface

v0.30.0 adds [four interactive page comparisons](https://tomorrow-wksp.github.io/gallery/field.html), [eight visual comparisons](https://tomorrow-wksp.github.io/gallery/polish.html) and an [offline review workflow](skills/frontend-design-spec/references/polish.md). The examples also work offline in the downloaded Skill. Try `$frontend-design-spec audit` for a read-only review or `$frontend-design-spec polish` for a scoped edit with matching before and after views. For a fresh page, [develop a distinctive composition](skills/frontend-design-spec/references/originality.md), weigh two layouts against the same decision, [choose the art direction](skills/frontend-design-spec/references/art-direction.md) through type, framing and color balance, then check the changed state and what the graphics actually represent. Set `"proof":true` for thumbnail and grayscale review. Use `blind: true` to shuffle screenshot pairs and hide version labels until reveal. Optional size and density checks catch tradeoffs.

## Pick an interaction

| Category | Try it | More examples |
| --- | --- | --- |
| Buttons | [Release a hold button early](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX12) | Jelly bounce, heart burst, magnet, ripple, shine |
| Navigation | [Split and merge a floating menu](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX04) | Active indicator, morphing menu, spring tabs, dock, sidebar |
| Overlays | [Expand a cover and go back](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX18) | Bottom sheet, blur, popover, drawer, confirmation |
| Lists | [Drag the last item to the top](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX24) | Dissolve, stagger, swipe to delete, reorder, expand |
| Feedback | [Send a paper plane](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX08) | Switch, progress, rolling numbers, checkmark, error shake |
| Transitions | [Tap anywhere to reveal the night sky](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX33) | Theme change, zoom, parallax, push, page flip |

The demo UI and prompts are in Chinese. Choose **0.5× 慢放** for half speed or **无动效** to compare the final state without motion. Open **查看提示词**, add your constraints and choose **复制提示词**. Paste the result into your preferred AI assistant.

For [FX12](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX12), release the button early. Then try adding this requirement.

> Show progress as I hold the archive button. Cancel on early release. Include an alternative confirmation button I can use with a keyboard.

With the Skill installed, ask `$frontend-design-spec Compare FX24 and FX27 for my task list.` Open `frontend-design-spec/ui-library/motion.html` offline or use the [motion index and CLI](skills/frontend-design-spec/references/motion.md).

## From components to pages

The [component gallery](https://tomorrow-wksp.github.io/gallery/index.html) has 100 examples in 24 categories. Search for M04 and click the preview to try it. [Design Studio](https://tomorrow-wksp.github.io/gallery/pages.html) offers 13 scenarios and exports an HTML prototype, revision guide and design spec.

<details>
<summary>Booking page walkthrough, before and after examples, and exports</summary>

[![Booking walkthrough](docs/media/tour-en.gif)](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&device=mobile&compare=design)

**Use the design with your preferred AI assistant. No installation needed.** In **Design Studio**, pick a design, open **引用方案** and select **通用 AI**. Copy the prompt and add your own brief, screenshot or relevant code. Remove sensitive details before sharing.

```text
Make the booking page more compact. Use 12px spacing and keep buttons at least 44px tall.
Preserve selected time slots, pricing and confirmation state. Suggest the changes and how to verify them.
```

Export an HTML prototype, revision guide and design spec from the studio. For assistants with Skill support, see [installation examples](#install-in-your-project) and [compatibility notes](docs/compatibility.md).

**Before and after** · Test both versions, copy the edit prompt or keep editing. [Court booking](https://tomorrow-wksp.github.io/gallery/cases.html#court) · [Store refund rates](https://tomorrow-wksp.github.io/gallery/cases.html#rates) · [Restock alerts](https://tomorrow-wksp.github.io/gallery/cases.html#shoes)

### Try the booking page

1. Open the [mobile booking demo](https://tomorrow-wksp.github.io/gallery/pages.html?scene=booking&ids=PG02,VS01,CL03,TY01&device=mobile). Pick the 23rd at 10:30 and choose **确认预约**.
2. Change **组件样式** to **单选列表**. Your booking stays selected. Edit the brand and headline under **编辑文案**.
3. Try a scoped edit under **只改一个区域**. Open **交付前检查** and select **运行检查** to check a sample flow at 390px and 1280px.
4. Select **三文件 ZIP**. Unzip and open `PREVIEW.html` to compare layouts and read both documents offline.

| Goal | Try |
| --- | --- |
| Test a multi-step journey | [Select, review and cancel a court booking](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&flow=steps-0-1-1&device=mobile) |
| Sample a screenshot | Use **从参考截图提取配色** for six editable color roles. The image stays on the device |
| Integrate a prototype | **工程接入** exports React and Vue iframe previews and Tailwind themes. Court bookings also include native slot pickers |
| Compare working designs | [Try three versions of the same court booking page](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&device=mobile&compare=design). Apply a visual change while keeping the current selection |
| Bring your own theme | Paste CSS variables under **沿用项目 CSS 变量**, review the changes and check text contrast before applying |
| Try a specific flow | [Book a court](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&device=mobile) · [Compare refund rates](https://tomorrow-wksp.github.io/gallery/pages.html?scene=rates) · [Restock alerts](https://tomorrow-wksp.github.io/gallery/pages.html?scene=shoes&device=mobile) · [Renew a book](https://tomorrow-wksp.github.io/gallery/pages.html?scene=books) |
| Reuse design tokens | Edit spacing, type and radius under **设计参数与 CSS**, then download CSS |
| Find a layout | [13 interactive scenarios](skills/frontend-design-spec/references/studio.md) |
| Compare mobile dialogs | [M04 and M05 side by side](https://tomorrow-wksp.github.io/gallery/?compare=M04,M05&device=mobile&live=1) |
| Inspect a complete handoff | [Prototype](https://tomorrow-wksp.github.io/demo/PREVIEW.html), [revision guide](examples/04-live-set/GUIDE.md) and [specification](examples/04-live-set/DESIGN.md) |
| Continue on another device | Save a JSON file under **保存与恢复方案**, then import it on the other device |

The studio matches briefs locally against built-in examples. Its interface and sample documents are in Chinese. The Skill asks your assistant to adapt the design to your project and respond in your language.

</details>

## Install in your project

For a regular chat, paste the prompt directly. For a supported coding agent, run **one** of the following commands in the project folder with Git, Node.js 22.20+ and npm. Back up any existing copy first.

**Standard project install** · The CLI can detect your agent or ask which one to use. By default it reports anonymous installation data to [skills.sh](https://www.skills.sh/docs/faq). Use a command below with `--no-telemetry` to opt out.

```bash
npx skills@1.12.2 add lgl127498/frontend-design-spec -p
```

**Codex · telemetry off.** Copies the default branch and skips confirmation.

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a codex -p --copy -y --no-telemetry
```

**Claude Code · telemetry off.** Copies the default branch and skips confirmation.

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a claude-code -p --copy -y --no-telemetry
```

[Download the ZIP](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.30.0/frontend-design-spec-v0.30.0-skill.zip). Extract the entire `frontend-design-spec/` folder into `.agents/skills/` for Codex or `.claude/skills/` for Claude Code. Start a new session. In Claude Code use `/` in place of `$`.

```text
$frontend-design-spec full Design a mobile yoga booking page. Let people pick a date and a time, then join a waitlist if the class is full.
```

```text
$frontend-design-spec edit Switch the time slots to a radio list. Preserve the selected date and booking.
```

```text
$frontend-design-spec recommend A weekly sales dashboard with comparable rankings and aligned figures.
```

Use `full` for all three files, `spec` for just the specification, `preview` for a prototype or `quick` for a small component. Ask about a component by name to browse visual examples.

## Data and scope

Likes and bookmarks stay in the current browser. [Statistics and privacy](https://tomorrow-wksp.github.io/stats.html) shows daily public GitHub totals and a browser opt-out. The offline Skill sends no analytics. See [measurement details](docs/analytics.md).

Use **复制对比链接** to share the same preset choices. **分享图片** renders a 3∶4 design card or a full-page PNG at 2× resolution. Images use the initial demo state, keep local styles and omit custom copy by default. Tested in desktop Chromium.

Shared URLs carry only built-in options. Exports include your custom copy. The prompt also includes the original brief. Demos use simulated data and reset on reload. To work offline, open `ui-library/pages.html` or `ui-library/library.html` in the Skill folder.

[Component catalog](skills/frontend-design-spec/ui-library/CATALOG.md) · [Compatibility](docs/compatibility.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Report an issue](https://github.com/lgl127498/frontend-design-spec/issues) · [MIT](LICENSE) © linguoliang
