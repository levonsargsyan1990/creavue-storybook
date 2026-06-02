# Creavue Storybook

The living **Storybook reference** for the Creavue design system.

This repo contains **only** the Storybook app (config + stories). The actual
design tokens, CSS, and fonts live in a separate, reusable package:

➡️ **[join-the-movement-design-system](https://github.com/levonsargsyan1990/join-the-movement-design-system)**

This Storybook consumes that package as a Git dependency (pinned to a tag), so the
two concerns stay cleanly separated:

| Repo | Responsibility |
| ---- | -------------- |
| `join-the-movement-design-system` | Tokens, CSS components, fonts — the reusable library |
| `creavue-storybook` *(this repo)* | Documentation / preview of the library |

---

## 🚀 Quick start

### Prerequisites
- Node.js **18+**
- npm **9+**
- Git access to the design-system repo (the dependency is installed from GitHub)

```bash
npm install            # installs Storybook + the design-system package from GitHub
npm run storybook      # http://localhost:6006
```

### Static build
```bash
npm run build-storybook   # outputs ./storybook-static
```

---

## 🔗 How it consumes the design system

`package.json`:

```json
{
  "dependencies": {
    "join-the-movement-design-system":
      "github:levonsargsyan1990/join-the-movement-design-system#v0.1.0"
  }
}
```

The styles are imported once in `.storybook/preview.js`. The bare specifier
resolves through the package's `"."` export to its `index.css` bundle:

```js
import "join-the-movement-design-system";
```

Brand assets (logo) are served from the installed package via `staticDirs` in
`.storybook/main.js`.

### Updating to a new design-system version
1. Bump the pinned tag in `package.json` (e.g. `#v0.2.0`).
2. `npm install`
3. `npm run storybook` to verify.

---

## 🗂 Structure

```
creavue-storybook/
├── .storybook/        # main.js, preview.js, preview-head.html
├── stories/
│   ├── foundations/   # Colors, Typography, Spacing & Layout, Radii & Shadows
│   ├── components/    # Button, Badge, Card, Form, Navigation, Stat, Contact, Footer
│   ├── patterns/      # Hero, Section header
│   └── Introduction.mdx
├── package.json
└── README.md
```

---

## 🎛 Toolbar controls

| Control       | Options          | Effect                                |
| ------------- | ---------------- | ------------------------------------- |
| **Theme**     | Dark / Light     | Swaps the full color palette          |
| **Motion**    | On / Off         | Toggles reveal + ambient animations   |
| **CTA style** | Lime / Gradient  | Switches the call-to-action treatment |

---

## 📄 License

[MIT](./LICENSE) © Creavue
