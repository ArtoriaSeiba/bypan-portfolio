# bypan. — Retro 8-Bit Freelance Studio Portfolio

The personal freelance portfolio of **Irfan Niesa (`bypan.`)**, built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Vite 6**, and **Motion**, deployed on **Cloudflare Workers**.

<p>
  <a href="https://bypan.my">
    <img src="https://img.shields.io/badge/Live_Site-bypan.my-166D45?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live Site" />
  </a>
  <img src="https://img.shields.io/badge/React_19-TypeScript-182C25?style=for-the-badge&logo=react&logoColor=white" alt="React 19 & TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-Vite_6-F2B705?style=for-the-badge&logo=tailwindcss&logoColor=182C25" alt="Tailwind CSS v4 & Vite 6" />
</p>

## Highlights

- **Hyrule Quest 8-Bit Design System** — High-contrast cream parchment (`#FAF7EC`), deep pine ink (`#182C25`), emerald (`#166D45`), gold (`#F2B705`), and aqua (`#7CE8E1`) palette with hard zero-blur pixel shadows and crisp, unpixelated UI screenshots.
- **Interactive Quest Journey** — Stage-select showcase for 4 shipped builds (`DennBurger`, `Sprout Land v2.0`, `GigSpot`, `Pestify Sdn. Bhd.`) with keyboard navigation (`ArrowLeft` / `ArrowRight` / `Escape`) and a full-screen screenshot lightbox + technical specs modal.
- **Choreographed 60fps Motion** — Shared `motion` primitives (`layoutId` gliding nav/stage plates, directional panel swaps, 10-segment scroll XP meter `LV.1 → MAX`) with full `prefers-reduced-motion` support.
- **Web Audio Retro SFX** — Synthesized 8-bit UI blips with a navbar toggle (`SFX:ON` / `SFX:OFF`).
- **Interactive Armory & Brief Composer** — Filter tools across the 4 builds and compose one-click WhatsApp/Email project briefs.

## Featured Projects

| Stage | Project | Stack | Live Link |
| :---: | --- | --- | --- |
| Q1 | **DennBurger** | React 19, TypeScript, Tailwind CSS v4, Vite, Motion | [dennburger.vercel.app](https://dennburger.vercel.app/#top) |
| Q2 | **Sprout Land v2.0** | Python, Pygame, PyTMX, Tiled, Vercel | [sproutland.vercel.app](https://sproutland.vercel.app/#showcase) |
| Q3 | **GigSpot** | Next.js, TypeScript, Prisma, MySQL, MediaPipe, ArUco | [mygigspot.vercel.app/dashboard](https://mygigspot.vercel.app/dashboard) |
| Q4 | **Pestify Sdn. Bhd.** | WordPress, PHP, Kadence Child Theme, WooCommerce | [pestify-preview.s3-tastewp.com](https://pestify-preview.s3-tastewp.com/) |

## Local Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc --noEmit && vite build
```

## Deployment (Cloudflare Workers)

Configured via `wrangler.jsonc` using static assets (`./dist`) with SPA fallback routing:

```bash
npm run build
npx wrangler deploy
```

## License

Portfolio design and code © 2026 Muhammad Irfan Niesa Razis (`bypan.`).
