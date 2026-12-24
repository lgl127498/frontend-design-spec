# Frontend Design Spec

**Browse 100 UI examples in 24 categories. Try a component and copy its prompt into your AI assistant.**

[Browse components](https://tomorrow-wksp.github.io/?utm_source=github) · [Open Design Studio](https://tomorrow-wksp.github.io/gallery/pages.html) · [Download the Skill](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.28.0/frontend-design-spec-v0.28.0-skill.zip) · [简体中文](README.md)

Search for M04, click its image to try it, then choose **引用指令** to copy the prompt. For a walkthrough, click **新手引导**. You can also [compare three booking pages](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&device=mobile&compare=design).

[![Select two hours, switch styles and round the buttons. The booking stays at ¥140.](docs/media/tour-en.gif)](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=court&device=mobile&compare=design)

**Use the design with your preferred AI assistant. No installation needed.** In **Design Studio**, pick a design, open **引用方案** and select **通用 AI**. Copy the prompt and add your own brief, screenshot or relevant code. Remove sensitive details before sharing.

```text
Make the booking page more compact. Use 12px spacing and keep buttons at least 44px tall.
Preserve selected time slots, pricing and confirmation state. Suggest the changes and how to verify them.
```

Export an HTML prototype, revision guide and design spec from the studio. For assistants with Skill support, see [installation examples](#install-in-your-project) and [compatibility notes](docs/compatibility.md).

**Before and after** · Test both versions, copy the edit prompt or keep editing. [Court booking](https://lgl127498.github.io/frontend-design-spec/gallery/cases.html#court) · [Store refund rates](https://lgl127498.github.io/frontend-design-spec/gallery/cases.html#rates) · [Restock alerts](https://lgl127498.github.io/frontend-design-spec/gallery/cases.html#shoes)

## Try it before installing

1. Open the [mobile booking demo](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=booking&ids=PG02,VS01,CL03,TY01&device=mobile). Pick the 23rd at 10:30 and choose **确认预约**.
2. Change **组件样式** to **单选列表**. Your booking stays selected. Edit the brand and headline under **编辑文案**.
3. Try a scoped edit under **只改一个区域**. Open **交付前检查** and select **运行检查** to check a sample flow at 390px and 1280px.
4. Select **三文件 ZIP**. Unzip and open `PREVIEW.html` to compare layouts and read both documents offline.

| Goal | Try |
| --- | --- |
| Test a multi-step journey | [Select, review and cancel a court booking](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=court&flow=steps-0-1-1&device=mobile) |
| Sample a screenshot | Use **从参考截图提取配色** for six editable color roles. The image stays on the device |
| Integrate a prototype | **工程接入** exports React and Vue iframe previews and Tailwind themes. Court bookings also include native slot pickers |
| Compare working designs | [Try three versions of the same court booking page](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=court&device=mobile&compare=design). Apply a visual change while keeping the current selection |
| Bring your own theme | Paste CSS variables under **沿用项目 CSS 变量**, review the changes and check text contrast before applying |
| Try a specific flow | [Book a court](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=court&device=mobile) · [Compare refund rates](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=rates) · [Restock alerts](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=shoes&device=mobile) · [Renew a book](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=books) |
| Reuse design tokens | Edit spacing, type and radius under **设计参数与 CSS**, then download CSS |
| Find a layout | [13 interactive scenarios](skills/frontend-design-spec/references/studio.md) |
| Compare mobile dialogs | [M04 and M05 side by side](https://lgl127498.github.io/frontend-design-spec/gallery/?compare=M04,M05&device=mobile&live=1) |
| Inspect a complete handoff | [Prototype](https://lgl127498.github.io/frontend-design-spec/demo/PREVIEW.html), [revision guide](examples/04-live-set/GUIDE.md) and [specification](examples/04-live-set/DESIGN.md) |
| Continue on another device | Save a JSON file under **保存与恢复方案**, then import it on the other device |

The studio matches briefs locally against built-in examples. Its interface and sample documents are in Chinese. The Skill asks your assistant to adapt the design to your project and respond in your language.

## Install in your project

These are two installation examples. The online studio defaults to plain text prompts. The v0.28.0 offline archive still uses Skill commands. File access depends on your assistant and its permissions. For regular chat, use the plain text prompt above.

**Codex** · Run in the project directory with Git, Node.js 22.20+ and npm. This copies the default branch and skips confirmation. Back up any existing installation.

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a codex -p --copy -y --no-telemetry
```

**Claude Code** · Run in the project directory. This copies the default branch and skips confirmation.

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a claude-code -p --copy -y --no-telemetry
```

[Download the ZIP](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.28.0/frontend-design-spec-v0.28.0-skill.zip). Extract the entire `frontend-design-spec/` folder into `.agents/skills/` for Codex or `.claude/skills/` for Claude Code. Start a new session. In Claude Code use `/` in place of `$`.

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
